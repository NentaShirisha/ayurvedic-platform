const express = require('express');
const router = express.Router();
const { createSlot, getSlotsByDoctor, lockSlot, releaseSlot, addRecurringSlots } = require('../models/slot');
const { createAppointment, getAppointmentsByUser, updateAppointmentStatus } = require('../models/appointment');
const auth = require('../middleware/auth');

// Add recurring slots for doctor
router.post('/recurring', auth, async (req, res) => {
  try {
    const { doctor_id, day, start, end } = req.body;
    if (req.user.role !== 'doctor' && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const count = await addRecurringSlots(doctor_id, day, start, end);
    res.json({ message: `Added ${count} recurring slots.` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get slots for a doctor
router.get('/doctor/:doctorId', async (req, res) => {
  try {
    const slots = await getSlotsByDoctor(req.params.doctorId);
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Book a slot (lock for 5 min, require confirmation)
router.post('/book', auth, async (req, res) => {
  try {
    const { slot_id, doctor_id } = req.body;
    // Lock slot for 5 min
    const locked_until = new Date(Date.now() + 5 * 60 * 1000);
    await lockSlot(slot_id, locked_until);
    // Create appointment with confirmed: false
    const appointment = await createAppointment(req.user.id, doctor_id, slot_id, 'booked');
    res.json({ appointment, locked_until });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Confirm booking (mock OTP)
router.post('/confirm', auth, async (req, res) => {
  // For MVP, just mark confirmed true
  res.json({ message: 'OTP confirmed (mock)' });
});

// Release slot if not confirmed
router.post('/release', auth, async (req, res) => {
  try {
    const { slot_id } = req.body;
    await releaseSlot(slot_id);
    res.json({ message: 'Slot released' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

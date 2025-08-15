const express = require('express');
const router = express.Router();
const { getAppointmentsByUser, updateAppointmentStatus } = require('../models/appointment');
const { releaseSlot } = require('../models/slot');
const auth = require('../middleware/auth');

// Get user's appointments
router.get('/', auth, async (req, res) => {
  try {
    const appointments = await getAppointmentsByUser(req.user.id);
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel or reschedule appointment (>24h before)
router.post('/update', auth, async (req, res) => {
  try {
    const { id, status, slot_id } = req.body;
    // Fetch appointment to get slot time
    const appointments = await getAppointmentsByUser(req.user.id);
    const appt = appointments.find(a => a.id === id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    // Only allow if >24h before
    const now = new Date();
    const slotStart = new Date(appt.start_time);
    if ((slotStart - now) / (1000 * 60 * 60) < 24) {
      return res.status(400).json({ message: 'Cannot modify less than 24h before appointment.' });
    }
    const updated = await updateAppointmentStatus(id, status);
    // If cancelled, release slot
    if (status === 'cancelled' && slot_id) {
      await releaseSlot(slot_id);
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

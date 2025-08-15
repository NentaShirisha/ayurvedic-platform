const express = require('express');
const router = express.Router();
const { getDoctors } = require('../models/doctor');

// GET /doctors?specialization=...&mode=...
router.get('/', async (req, res) => {
  try {
    const { specialization, mode } = req.query;
    const doctors = await getDoctors({ specialization, mode });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

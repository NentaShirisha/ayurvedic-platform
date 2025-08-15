const express = require('express');
const router = express.Router();
const pool = require('../models/db');
const auth = require('../middleware/auth');

// Get all doctors (admin only)
router.get('/doctors', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const result = await pool.query('SELECT * FROM doctors');
  res.json(result.rows);
});

// Get all users (admin only)
router.get('/users', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const result = await pool.query('SELECT * FROM users');
  res.json(result.rows);
});

module.exports = router;

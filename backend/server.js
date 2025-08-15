// Background job to release expired slot locks
const pool = require('./models/db');
setInterval(async () => {
  try {
    await pool.query(`UPDATE slots SET locked_until = NULL, is_booked = FALSE WHERE locked_until IS NOT NULL AND locked_until < NOW() AND is_booked = FALSE`);
  } catch (e) {
    console.error('Slot release job error:', e); // Log full error object
  }
}, 60 * 1000); // every 1 minute
// Entry point for Express server
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('Amrutam Backend API Running');
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/slots', require('./routes/slots'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/admin', require('./routes/admin'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

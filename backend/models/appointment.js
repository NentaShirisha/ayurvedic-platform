const pool = require('./db');

// Appointment model functions
const createAppointment = async (user_id, doctor_id, slot_id, status = 'booked') => {
  const result = await pool.query(
    'INSERT INTO appointments (user_id, doctor_id, slot_id, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, doctor_id, slot_id, status]
  );
  return result.rows[0];
};

const getAppointmentsByUser = async (user_id) => {
  const result = await pool.query('SELECT * FROM appointments WHERE user_id = $1', [user_id]);
  return result.rows;
};

const updateAppointmentStatus = async (id, status) => {
  const result = await pool.query(
    'UPDATE appointments SET status = $1 WHERE id = $2 RETURNING *',
    [status, id]
  );
  return result.rows[0];
};

module.exports = { createAppointment, getAppointmentsByUser, updateAppointmentStatus };

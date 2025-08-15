const pool = require('./db');

// Doctor model functions
const createDoctor = async (user_id, specialization, mode, bio) => {
  const result = await pool.query(
    'INSERT INTO doctors (user_id, specialization, mode, bio) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, specialization, mode, bio]
  );
  return result.rows[0];
};

const getDoctors = async (filters = {}) => {
  let query = `
    SELECT d.*, u.name, u.email, MIN(s.start_time) as next_available
    FROM doctors d
    JOIN users u ON d.user_id = u.id
    LEFT JOIN slots s ON s.doctor_id = d.id AND s.is_booked = FALSE AND s.start_time > NOW()
    WHERE 1=1`;
  const params = [];
  let idx = 1;
  if (filters.specialization) {
    query += ` AND d.specialization = $${idx++}`;
    params.push(filters.specialization);
  }
  if (filters.mode) {
    query += ` AND d.mode = $${idx++}`;
    params.push(filters.mode);
  }
  query += ` GROUP BY d.id, u.name, u.email`;
  query += ` ORDER BY next_available ASC NULLS LAST`;
  const result = await pool.query(query, params);
  return result.rows;
};

const getDoctorById = async (id) => {
  const result = await pool.query('SELECT * FROM doctors WHERE id = $1', [id]);
  return result.rows[0];
};

module.exports = { createDoctor, getDoctors, getDoctorById };

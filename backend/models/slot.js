const pool = require('./db');

// Slot model functions
const createSlot = async (doctor_id, start_time, end_time) => {
  const result = await pool.query(
    'INSERT INTO slots (doctor_id, start_time, end_time) VALUES ($1, $2, $3) RETURNING *',
    [doctor_id, start_time, end_time]
  );
  return result.rows[0];
};

const getSlotsByDoctor = async (doctor_id) => {
  const result = await pool.query('SELECT * FROM slots WHERE doctor_id = $1', [doctor_id]);
  return result.rows;
};

const lockSlot = async (slot_id, locked_until) => {
  const result = await pool.query(
    'UPDATE slots SET locked_until = $1 WHERE id = $2 RETURNING *',
    [locked_until, slot_id]
  );
  return result.rows[0];
};

const releaseSlot = async (slot_id) => {
  const result = await pool.query(
    'UPDATE slots SET locked_until = NULL, is_booked = FALSE WHERE id = $1 RETURNING *',
    [slot_id]
  );
  return result.rows[0];
};

// Recurring slot creation (e.g., every Monday 10:00-11:00 for next 4 weeks)
const addRecurringSlots = async (doctor_id, day, start, end) => {
  const daysOfWeek = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = new Date();
  let count = 0;
  for (let i = 0; i < 28; i++) { // next 4 weeks
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (daysOfWeek[d.getDay()] === day) {
      const [sh, sm] = start.split(':');
      const [eh, em] = end.split(':');
      const start_time = new Date(d);
      start_time.setHours(Number(sh), Number(sm), 0, 0);
      const end_time = new Date(d);
      end_time.setHours(Number(eh), Number(em), 0, 0);
      await createSlot(doctor_id, start_time, end_time);
      count++;
    }
  }
  return count;
};

module.exports = { createSlot, getSlotsByDoctor, lockSlot, releaseSlot, addRecurringSlots };

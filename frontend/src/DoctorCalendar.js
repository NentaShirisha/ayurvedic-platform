import React, { useEffect, useState } from 'react';

function DoctorCalendar({ token, user }) {
  const [slots, setSlots] = useState([]);
  const [recurring, setRecurring] = useState({ day: '', start: '', end: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user?.role === 'doctor') {
      fetch(`http://localhost:5000/api/slots/doctor/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(setSlots);
    }
  }, [user, token]);

  const handleRecurring = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/slots/recurring', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...recurring, doctor_id: user.id }),
    })
      .then(res => res.json())
      .then(data => setMessage(data.message || 'Recurring slots added!'));
  };

  return (
    <div>
      <h2>Doctor Calendar</h2>
      <form onSubmit={handleRecurring} style={{ marginBottom: '1em', display: 'flex', gap: '1em', alignItems: 'center' }}>
        <label>Recurring Day:
          <select value={recurring.day} onChange={e => setRecurring({ ...recurring, day: e.target.value })}>
            <option value="">Select</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
          </select>
        </label>
        <label>Start Time:
          <input type="time" value={recurring.start} onChange={e => setRecurring({ ...recurring, start: e.target.value })} />
        </label>
        <label>End Time:
          <input type="time" value={recurring.end} onChange={e => setRecurring({ ...recurring, end: e.target.value })} />
        </label>
        <button type="submit">Add Recurring Slot</button>
      </form>
      {message && <div style={{ color: 'green', marginBottom: '1em' }}>{message}</div>}
      <ul>
        {slots.map(slot => (
          <li key={slot.id}>
            {new Date(slot.start_time).toLocaleString()} - {new Date(slot.end_time).toLocaleString()} {slot.is_booked ? '(Booked)' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DoctorCalendar;

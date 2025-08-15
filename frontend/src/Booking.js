import React, { useState, useEffect } from 'react';

function Booking({ doctor, token, onBooked }) {
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (doctor) {
      fetch(`http://localhost:5000/api/slots/doctor/${doctor.id}`)
        .then(res => res.json())
        .then(setSlots);
    }
  }, [doctor]);

  const bookSlot = () => {
    fetch('http://localhost:5000/api/slots/book', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ slot_id: selectedSlot.id, doctor_id: doctor.id }),
    })
      .then(res => res.json())
      .then(() => setOtpStep(true));
  };

  const confirmOtp = () => {
    fetch('http://localhost:5000/api/slots/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ slot_id: selectedSlot.id }),
    })
      .then(res => res.json())
      .then(() => onBooked());
  };

  if (!doctor) return null;

  return (
    <div>
      <h2>Book Slot for {doctor.name}</h2>
      <ul>
        {slots.filter(s => !s.is_booked).map(slot => (
          <li key={slot.id}>
            <span>
              {new Date(slot.start_time).toLocaleString()} - {new Date(slot.end_time).toLocaleString()}
            </span>
            <button onClick={() => setSelectedSlot(slot)}>Select</button>
          </li>
        ))}
      </ul>
      {selectedSlot && !otpStep && <button onClick={bookSlot}>Book & Lock Slot</button>}
      {otpStep && (
        <div style={{ display: 'flex', gap: '1em', alignItems: 'center', marginTop: '1em' }}>
          <span>Enter OTP (mock):</span>
          <input value={otp} onChange={e => setOtp(e.target.value)} />
          <button onClick={confirmOtp}>Confirm</button>
        </div>
      )}
    </div>
  );
}

export default Booking;

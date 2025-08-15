import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function DoctorDiscovery({ onSelectDoctor }) {
  const [doctors, setDoctors] = useState([]);
  const [specialization, setSpecialization] = useState('');
  const [mode, setMode] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check for token in localStorage or context (if you want persistent login)
    // For now, check if window.location.search has ?token=...
    // Or pass token as prop and check here
    // If you want to enforce login, you can redirect:
    // if (!token) navigate('/login');
    // But in your app, login is on the same page, so just show doctors if logged in
    let url = 'http://localhost:5000/api/doctors?';
    if (specialization) url += `specialization=${specialization}&`;
    if (mode) url += `mode=${mode}`;
    fetch(url)
      .then(res => res.json())
      .then(setDoctors);
  }, [specialization, mode]);

    return (
      <div>
        <h2>Discover Doctors</h2>
        <div style={{ display: 'flex', gap: '1em', marginBottom: '1em' }}>
          <input placeholder="Specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} />
          <select value={mode} onChange={e => setMode(e.target.value)}>
            <option value="">All Modes</option>
            <option value="online">Online</option>
            <option value="in-person">In-Person</option>
          </select>
        </div>
        <ul>
          {(Array.isArray(doctors) ? doctors : []).map(doc => (
            <li key={doc.id}>
              <span>
                <b>{doc.name}</b> ({doc.specialization}, {doc.mode})
              </span>
              <button onClick={() => onSelectDoctor(doc)}>Book</button>
            </li>
          ))}
        </ul>
        {!Array.isArray(doctors) && <div style={{color:'red'}}>No doctors found or server error.</div>}
      </div>
    );
}

export default DoctorDiscovery;

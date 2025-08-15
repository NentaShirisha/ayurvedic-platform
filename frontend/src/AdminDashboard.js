import React, { useEffect, useState } from 'react';

function AdminDashboard({ token, user }) {
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetch('http://localhost:5000/api/admin/doctors', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(setDoctors);
      fetch('http://localhost:5000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(setUsers);
    }
  }, [token, user]);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Doctors</h3>
      <ul>
        {doctors.map(doc => (
          <li key={doc.id}>{doc.name} ({doc.specialization}, {doc.mode})</li>
        ))}
      </ul>
      <h3>Users</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;

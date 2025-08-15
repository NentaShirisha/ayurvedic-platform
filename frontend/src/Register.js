import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

function Register({ onRegister }) {
  const [form, setForm] = useState({
    name: '',
    password: '',
    email: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password
        })
      });
      const data = await res.json();
      if (data.id) {
        onRegister();
        navigate('/login');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="register-bg">
      <div className="register-card">
        <div className="register-title">Register New User</div>
        <div className="register-subtitle">Create an Account</div>
        <form onSubmit={handleSubmit}>
          <label>Name
            <input type="text" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} required />
          </label>
          <label>Email
            <input type="email" name="email" placeholder="example@domain.com" value={form.email} onChange={handleChange} required />
          </label>
          <label>Password
            <input type="password" name="password" placeholder="Create a strong password" value={form.password} onChange={handleChange} required />
          </label>
          <button type="submit">Register</button>
        </form>
        {error && <div className="register-error">{error}</div>}
        <div className="login-register-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;

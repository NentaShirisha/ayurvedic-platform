import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // Replace with your backend API call
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.token) {
        onLogin(data.token, data.user);
        navigate('/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-title">User Login</div>
        <div className="login-welcome">Welcome Back</div>
        <form onSubmit={handleSubmit}>
          <label>Email
            <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
          </label>
          <label>Password
            <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
          </label>
          <button type="submit">Login</button>
        </form>
        {error && <div className="login-error">{error}</div>}
        <div className="login-register-link">
          New here? <Link to="/register">Register Now</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

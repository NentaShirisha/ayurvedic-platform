
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [token, setToken] = useState('');
  const [user, setUser] = useState(null);

  const handleLogin = (token, user) => {
    setToken(token);
    setUser(user);
  };

  const handleRegister = () => {
    // Optionally show a message or auto-login
  };

  const handleLogout = () => {
    setToken('');
    setUser(null);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} />
        <Route path="/register" element={token ? <Navigate to="/dashboard" /> : <Register onRegister={handleRegister} />} />
        <Route path="/dashboard" element={token ? <Dashboard user={user} /> : <Navigate to="/login" />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;

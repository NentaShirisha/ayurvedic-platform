import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  return (
    <nav className="navbar">
      <div className="navbar-logo">Ayurvedic Doctor Consultation Platform</div>
      <ul className="navbar-links">
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
        <li><Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>User Login</Link></li>
        <li><Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>Register</Link></li>
        <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;

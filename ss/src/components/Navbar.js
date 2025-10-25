// src/components/Navbar.js

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      {/* ... (container setup) ... */}
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            {/* Navigating to Home/Dashboard */}
            <Link className="nav-link" to="/">Home</Link> 
          </li>
          <li className="nav-item">
            {/* Navigating to the Employee Form */}
            <Link className="nav-link" to="/employee-form">Employee Form</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;
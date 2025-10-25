// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';         // <-- The Dashboard Page
import EmployeeForm from './pages/EmployeeForm'; // <-- The Form Page

const App = () => {
  return (
    <Router>
      <Navbar /> {/* This is always visible */}
      <main>
        <Routes>
          {/* Connection 1: Maps the root URL (/) to the Home component */}
          <Route path="/" element={<Home />} /> 
          
          {/* Connection 2: Maps the /employee-form URL to the EmployeeForm component */}
          <Route path="/employee-form" element={<EmployeeForm />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
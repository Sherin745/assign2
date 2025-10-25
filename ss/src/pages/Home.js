// src/pages/Home.js

import React, { useState, useEffect } from 'react';
// Assuming these helper files exist in your project structure
import { getEmployees } from '../api'; 
import EmployeeCard from '../components/EmployeeCard';

const Home = () => {
  // 1. State for the data and loading status
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. useEffect for API data fetching
  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        // Use the centralized API function to fetch data
        const data = await getEmployees();
        setEmployees(data);
      } catch (error) {
        // Handle API call errors (e.g., connection issues)
        console.error("Failed to load employee data:", error);
      } finally {
        // Stop loading regardless of success or failure
        setLoading(false);
      }
    };

    fetchEmployeeData();
  }, []); // Run only once on component mount

  // 3. Conditional Rendering (Loading State)
  if (loading) {
    return (
      <div className="container mt-5 text-center">
        {/* Bootstrap Spinner */}
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading Employee Data...</p>
      </div>
    );
  }

  // 4. Conditional Rendering (No Data State)
  if (employees.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-warning">No Employee Data Found.</h2>
        <p>The API returned no data or an error occurred during the request.</p>
      </div>
    );
  }

  // 5. Final Display (Dashboard/List View)
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Employee Dashboard (Card View)</h2>
      
      {/* Bootstrap 'row' for card layout */}
      <div className="row">
        {employees.map(employee => (
          // Render the modular EmployeeCard component for each item
          // EmployeeCard will handle the display of id, name, and email
          <EmployeeCard 
            key={employee.id} 
            employee={employee} 
          /> 
        ))}
      </div>
    </div>
  );
};

export default Home;
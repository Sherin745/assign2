import React, { useState } from 'react';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    location: '',
    salary: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Employee Data Submitted:', formData);
    alert(`Employee ${formData.name} added (See console for data)`);
    
    // Reset form after submission
    setFormData({
      name: '',
      designation: '',
      location: '',
      salary: '',
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Create New Employee</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm">
        
        {/* Name Field */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        {/* Designation Field */}
        <div className="mb-3">
          <label htmlFor="designation" className="form-label">Designation</label>
          <input
            type="text"
            className="form-control"
            id="designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />
        </div>

        {/* Location Field */}
        <div className="mb-3">
          <label htmlFor="location" className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        {/* Salary Field */}
        <div className="mb-3">
          <label htmlFor="salary" className="form-label">Salary</label>
          <input
            type="number"
            className="form-control"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" className="btn btn-success mt-3">Submit Employee</button>
      </form>
    </div>
  );
};

export default EmployeeForm;
// src/components/EmployeeCard.js
import React from 'react';

const EmployeeCard = ({ employee }) => {
  const { id, name, email } = employee;

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100 border-success">
        <div className="card-body">
          <h5 className="card-title text-primary">{name}</h5>
          <h6 className="card-subtitle mb-2 text-muted">ID: {id}</h6>
          <p className="card-text">
            <span className="fw-bold">Email:</span> {email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
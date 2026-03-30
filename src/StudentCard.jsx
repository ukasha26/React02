import React from 'react';

function StudentCard({ name, course, rollNo }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card id-card shadow-sm text-center">
        <div className="card-header card-header-bg py-2">
          STUDENT IDENTIFICATION
        </div>
        <div className="card-body">
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`}
            alt="Avatar"
            className="rounded-circle avatar-img mb-3 shadow-sm"
          />
          <h4 className="fw-bold text-dark mb-1">{name}</h4>
          <p className="text-primary fw-semibold mb-3">{course}</p>
          <div className="bg-light p-2 rounded-3 mb-3">
            <span className="text-muted small d-block">ROLL NUMBER</span>
            <span className="fw-bold">{rollNo}</span>
          </div>
          <button className="btn btn-outline-dark btn-sm px-4 rounded-pill">
            View Profile
          </button>
        </div>
        <div className="card-footer bg-white border-0 pb-3">
          <small className="text-muted">Academic Session 2026</small>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
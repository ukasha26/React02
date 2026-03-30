import React from 'react';
import StudentCard from './StudentCard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const students = [
    { name: "Ali Ahmed", course: "Frontend Specialist", rollNo: "FE-2026-99" },
    { name: "Sara Khan", course: "Fullstack Developer", rollNo: "FS-2026-45" },
    { name: "Zeeshan Malik", course: "Database Engineer", rollNo: "DB-2026-12" }
  ];

  return (
    <div className="container mt-5">
      <div className="row mb-5 text-center">
        <div className="col">
          <h1 className="display-5 fw-bold text-dark">Enrollment Dashboard</h1>
          <p className="lead text-secondary">React Props & Vite Setup</p>
        </div>
      </div>
      <div className="row">
        {students.map((student, index) => (
          <StudentCard 
            key={index}
            name={student.name} 
            course={student.course} 
            rollNo={student.rollNo} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;
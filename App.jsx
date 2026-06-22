import React from "react";
import "./App.css";

function App() {
  return (
    <>
      <h1 className="main-heading">Student Profile Dashboard</h1>

      <div className="container">

        <div className="card">
          <div className="card-header">
            
          </div>

          <img
            className="profile-img"
            src="/src/assets/img1.jpeg"
            alt="Rahul Sharma"
          />

          <div className="card-body">
            <div className="info">
              <p><strong>Name:</strong> Rahul Sharma</p>
              <p><strong>Course:</strong> B.Tech CSE</p>
              <p><strong>Year:</strong> 3rd Year</p>
              <p><strong>CGPA:</strong> 8.5</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
           
          </div>

          <img
            className="profile-img"
            src="/src/assets/img2.jpeg"
            alt="Priya Singh"
          />

          <div className="card-body">
            <div className="info">
              <p><strong>Name:</strong> Priya Singh</p>
              <p><strong>Course:</strong> BCA</p>
              <p><strong>Year:</strong> 2nd Year</p>
              <p><strong>CGPA:</strong> 9.1</p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default App;
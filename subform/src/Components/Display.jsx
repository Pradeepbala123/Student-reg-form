import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Display.css";

function Display() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  // DELETE FUNCTION
  const handleDelete = (index) => {
    if (window.confirm("Do you want to delete this record?")) {
      let updated = [...students];
      updated.splice(index, 1);

      localStorage.setItem("students", JSON.stringify(updated));
      setStudents(updated);
    }
  };

  // UPDATE FUNCTION
  const handleUpdate = (index) => {
    navigate(`/form?edit=${index}`); // passing index in URL
  };

  return (
    <>
      <div className="navbar">
        <Link to="/form">Form</Link>
        <Link to="/display">Submission Details</Link>
      </div>

      <h2 className="title">All Registered Students</h2>

      <table>
        <thead>
          <tr>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>City</th>
            <th>Pin</th>
            <th>State</th>
            <th>Country</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((stu, index) => (
              <tr key={index}>
                <td>{stu.firstName}</td>
                <td>{stu.lastName}</td>
                <td>{stu.email}</td>
                <td>{stu.mobile}</td>
                <td>{stu.gender}</td>
                <td>{stu.dob}</td>
                <td>{stu.city}</td>
                <td>{stu.pin}</td>
                <td>{stu.state}</td>
                <td>{stu.country}</td>
                <td>{stu.course}</td>

                <td>
                  <button
                    className="update-btn"
                    onClick={() => handleUpdate(index)}
                  >
                    Update
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="12">No Records Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

export default Display;

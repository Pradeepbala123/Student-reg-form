import React, { useState, useEffect } from "react";
import validate from "./FormValidation";
import { useLocation, Link, useNavigate } from "react-router-dom";
import "./Form.css";

function Form() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    city: "",
    pin: "",
    state: "",
    country: "",
    course: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  // Check if editing
  const editIndex = new URLSearchParams(location.search).get("edit");

  // Load existing data when editing
  useEffect(() => {
    if (editIndex !== null) {
      const all = JSON.parse(localStorage.getItem("students")) || [];
      setValues(all[editIndex]);
    }
  }, [editIndex]);

  // Handling Input Change
  const handleInput = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      let all = JSON.parse(localStorage.getItem("students")) || [];

      if (editIndex !== null) {
        // UPDATE MODE
        all[editIndex] = values;
      } else {
        // CREATE MODE
        all.push(values);
      }

      localStorage.setItem("students", JSON.stringify(all));

      alert(editIndex !== null ? "Updated Successfully!" : "Submitted Successfully!");

      navigate("/display");
    }
  };

  return (
    <>
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/display">Submission Details</Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-containers">
          <h2 className="htag">
            {editIndex !== null ? "Edit Student Details" : "Student Registration Form"}
          </h2>

          <div className="form-group">
            <label>First Name</label>
            <input type="text" name="firstName" value={values.firstName} onChange={handleInput} />
            <span className="error">{errors.firstName}</span>
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input type="text" name="lastName" value={values.lastName} onChange={handleInput} />
            <span className="error">{errors.lastName}</span>
          </div>

          <div className="form-group">
            <label>Email ID</label>
            <input type="text" name="email" value={values.email} onChange={handleInput} />
            <span className="error">{errors.email}</span>
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input type="text" name="mobile" value={values.mobile} onChange={handleInput} />
            <span className="error">{errors.mobile}</span>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div className="radio-group">
              <label>
                <input type="radio" name="gender" value="Male"
                  checked={values.gender === "Male"}
                  onChange={handleInput}
                /> Male
              </label>
              <label>
                <input type="radio" name="gender" value="Female"
                  checked={values.gender === "Female"}
                  onChange={handleInput}
                /> Female
              </label>
            </div>
            <span className="error">{errors.gender}</span>
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dob" value={values.dob} onChange={handleInput} />
            <span className="error">{errors.dob}</span>
          </div>

          <div className="form-group">
            <label>City</label>
            <input type="text" name="city" value={values.city} onChange={handleInput} />
            <span className="error">{errors.city}</span>
          </div>

          <div className="form-group">
            <label>Pin</label>
            <input type="text" name="pin" value={values.pin} onChange={handleInput} />
            <span className="error">{errors.pin}</span>
          </div>

          <div className="form-group">
            <label>State</label>
            <input type="text" name="state" value={values.state} onChange={handleInput} />
            <span className="error">{errors.state}</span>
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" name="country" value={values.country} onChange={handleInput} />
            <span className="error">{errors.country}</span>
          </div>

          <div className="form-group">
            <label>Course</label>
            <div className="radio-group">
              {["BCA", "B.Com", "B.Sc", "BA", "MCA"].map((c) => (
                <label key={c}>
                  <input
                    type="radio"
                    name="course"
                    value={c}
                    checked={values.course === c}
                    onChange={handleInput}
                  />
                  {c}
                </label>
              ))}
            </div>
            <span className="error">{errors.course}</span>
          </div>

          <div className="button-group">
            <input type="submit" value={editIndex !== null ? "Update" : "Submit"} />
            <input type="reset" value="Reset" />
          </div>
        </div>
      </form>
    </>
  );
}

export default Form;

import React, { useState } from 'react';
import "./Login.css";
import { Link, useNavigate } from 'react-router-dom';
import validation from './SignupValidation';

function SignUp() {

  const [values, setValues] = useState({
    name: '',
    email: "",
    password: "",
  });

  const navigate = useNavigate(); // KEEP ONLY THIS

  const [error, setError] = useState({});

  const handleInput = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validation(values);
     console.log("Form submitted");
    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      fetch("http://localhost:8081/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      })
        .then(res => res.json())
        .then(data => {
          if (data.Status === "Success") {
            alert("Signup successful!");
            navigate("/");   // Redirect to login
          } else {
            alert("Signup failed!");
          }
        })
        .catch(err => console.log(err));
    }
    
  };

  return (
    <>
      <div className="login-box">
        <h1>SignUp</h1>
        <form onSubmit={handleSubmit}>
          
          <label className="email">Username</label>
          <div>
            <input type="text" onChange={handleInput} placeholder="Username" name="name" />
            {error.name && <span className="text-danger">{error.name}</span>}
          </div>

          <label className="email">E-Mail</label>
          <div>
            <input type="email" onChange={handleInput} placeholder="E-Mail" name="email" />
            {error.email && <span className="text-danger">{error.email}</span>}
          </div>

          <label className="Password">Password</label>
          <div className="pass">
            <input type="password" onChange={handleInput} placeholder="Enter Your Password" name="password" />
            {error.password && <span className="text-danger">{error.password}</span>}
          </div>

          <p className="text-line">
            Already have an account?
            <Link to="/" className="text-btn">Login</Link>
          </p>

          <button type="submit" className="login-button">SignUp</button>
        </form>
      </div>
    </>
  );
}

export default SignUp;

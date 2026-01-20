import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import validation from "./LoginValidation";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",

  });

  const [error, setError] = useState({});
  const navigate = useNavigate(); // <-- added

  const handleInput = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

const handleSubmit = (event) => {
  event.preventDefault();
  const validationErrors = validation(values);
  setError(validationErrors);

  if (Object.keys(validationErrors).length === 0) {
    fetch("http://localhost:8081/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
  email: values.email,
  password: values.password
})
    })
      .then(res => res.json())
      .then(data => {
        if (data.Status === "Success") {
          navigate("/Form");
        } else {
          alert("Invalid email or password!");
        }
      });
  }
};


  return (
    <div className="login-box">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <label>E-Mail</label>
        <input type="email" name="email" onChange={handleInput} placeholder="E-Mail" />
        {error.email && <span className="text-danger">{error.email}</span>}

        <label>Password</label>
        <input type="password" name="password" onChange={handleInput} placeholder="Enter Your Password" />
        {error.password && <span className="text-danger">{error.password}</span>}

       
        <p className="text-line">
          Don't have an account?
          <Link to="/signup" className="text-btn">Sign Up</Link>
        </p>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;

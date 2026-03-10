import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { validate } from '../../utils/validation';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import "./Page.css";  // <-- NEW CSS

function SignupPage({ navigate }) {
  const [user, setUser] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const error = validate(user, ["username", "email", "password"]);
    setErrors(error);
    if (Object.keys(error).length !== 0) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const exists = users.some(
      (u) => u.username === user.username || u.email === user.email
    );
    if (exists) {
      alert("Username or email already exists!");
      return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successful!");
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <form className="signup-card glass" onSubmit={handleSignup}>
        <h2 className="title">Create Account</h2>
        <p className="subtitle">Join the community</p>

        {/* USERNAME */}
        <div className="input-box">
          <FaUser className="input-icon" />
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={user.username || ""}
            onChange={handleChange}
          />
        </div>
        {errors?.username && (
          <span className="error-text">{errors.username}</span>
        )}

        {/* EMAIL */}
        <div className="input-box">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email || ""}
            onChange={handleChange}
          />
        </div>
        {errors?.email && <span className="error-text">{errors.email}</span>}

        {/* PASSWORD */}
        <div className="input-box">
          <FaLock className="input-icon" />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password || ""}
            onChange={handleChange}
          />
        </div>
        {errors?.password && (
          <span className="error-text">{errors.password}</span>
        )}

        <button type="submit" className="signup-btn">
          Sign Up
        </button>

        <p className="switch-text">
          Already have an account?{" "}
          <NavLink to="/login" className="switch-link">
            Login
          </NavLink>
        </p>
      </form>
    </div>
  );
}

export default SignupPage;

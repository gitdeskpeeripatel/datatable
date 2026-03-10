import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { FaUser, FaLock } from 'react-icons/fa';
import "./Page.css"; // <-- NEW CSS FILE

function LoginPage({ setIsAuth, navigate }) {
  const [user, setUser] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    let tempErrors = {};
    if (!user.username) tempErrors.username = "Username required";
    if (!user.password) tempErrors.password = "Password required";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const foundUser = users.find(
      (u) => u.username === user.username && u.password === user.password
    );
    if (!foundUser) {
      setErrors({ password: "Invalid username or password" });
      return;
    }

    setIsAuth(true);
    localStorage.setItem("isAuth", "true");
    alert("Login Successful!");
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card glass">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to continue</p>

        <form onSubmit={handleLogin} className="login-form">
          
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

          <button type="submit" className="login-btn">
            Login
          </button>

          <div className="signup-line">
            Don't have an account?{" "}
            <NavLink to="/signup" className="signup-link">
              Sign Up
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;

// src/pages/Auth.jsx
import React, { useState } from "react";

const Auth = () => {
  const [activeTab, setActiveTab] = useState("login"); // "login" or "register"

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as ${loginForm.email} (demo only)`);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert(`Registered ${registerForm.fullName} (demo only)`);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* TOP ICON + TITLE */}
        <div className="auth-header">
          <div className="auth-icon">🗳️</div>
          <div className="auth-title">
            <h2>ELECTION</h2>
            <h2>MONITORING</h2>
            <h2>SYSTEM</h2>
          </div>
        </div>

        {/* TABS */}
        <div className="auth-tabs">
          <button
            className={`tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => setActiveTab("login")}
          >
            Log in
          </button>
          <button
            className={`tab ${activeTab === "register" ? "active" : ""}`}
            onClick={() => setActiveTab("register")}
          >
            Register
          </button>
        </div>

        {/* LOGIN FORM */}
        {activeTab === "login" && (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label>
              Email address
              <input
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                required
              />
            </label>

            <button type="submit" className="auth-submit">
              Log in
            </button>

            <p className="auth-footer-text">
              New user?{" "}
              <span onClick={() => setActiveTab("register")}>Create account</span>
            </p>
          </form>
        )}

        {/* REGISTER FORM – with Full name + DOB like 2nd screenshot */}
        {activeTab === "register" && (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <label>
              Full name
              <input
                type="text"
                name="fullName"
                value={registerForm.fullName}
                onChange={handleRegisterChange}
                required
              />
            </label>

            <label>
              Date of birth
              <input
                type="date"
                name="dob"
                value={registerForm.dob}
                onChange={handleRegisterChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                required
              />
            </label>

            <label>
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                value={registerForm.confirmPassword}
                onChange={handleRegisterChange}
                required
              />
            </label>

            <button type="submit" className="auth-submit">
              Register
            </button>

            <p className="auth-footer-text">
              Already have an account?{" "}
              <span onClick={() => setActiveTab("login")}>Log in</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Auth;

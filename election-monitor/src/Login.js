// src/Login.js
import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin, demoUsers }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [securityKey, setSecurityKey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password, securityKey);
  };

  return (
    <div className="login-container">
      <h2>Election Monitor Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <label>
          Security Key
          <input
            type="text"
            value={securityKey}
            onChange={(e) => setSecurityKey(e.target.value)}
            required
          />
        </label>

        <button type="submit">Login</button>

        <p className="hint">
          Demo accounts for testing:<br />
          <b>Admin:</b> username <code>admin</code>,
          password <code>admin123</code>, key{" "}
          <code>ADMIN-EMS-KEY</code>
          <br />
          <b>Observer:</b> username <code>observer1</code>,
          password <code>obs123</code>, key{" "}
          <code>OBSERVER-EMS-KEY</code>
          <br />
          <b>Analyst:</b> username <code>analyst1</code>,
          password <code>ana123</code>, key{" "}
          <code>ANALYST-EMS-KEY</code>
        </p>
      </form>
    </div>
  );
}

export default Login;

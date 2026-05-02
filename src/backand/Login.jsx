import React, { useState } from 'react';
import axios from 'axios';
const Login = ({ onShowRegister }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin() {
        if (!username || !password) {
            alert("Empty username or password. Try again!");
            return;
        }

        axios.post("http://localhost/fWPD/selectDB.php", {
            username: username,
            password: password
        })
        .then(response => {
            // response.data is expected to be a JSON object from login.php
            if (response.data && response.data.status === "success") {
                alert("Login Successful!");
                // Store the username from the response data
                localStorage.setItem("USER", username); 
                window.location.reload();
            } else {
                alert(response.data.message + "Invalid username or password!");
            }
        })
        .catch(error => {
            console.error("Login error:", error);
            alert("An error occurred during login.");
        });
    }
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">
          <i className="fa-solid fa-circle-user fa-3x"></i>
        </div>
        <h3 className="login-title">Login</h3>
        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="button" className="login-btn" name='btnlog' onClick={handleLogin}>
            Login
          </button>
        </form>

        <p className="login-footer">
          <small>
            I haven't an account?{" "}
            <span className="register-link" onClick={onShowRegister}>
              Register
            </span>
          </small>
        </p>
      </div>
    </div>
  );
};

export default Login;
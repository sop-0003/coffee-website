import React, { useState } from 'react';
import axios from 'axios';
function Register({ onShowLogin }) {
  const [fullname, setfullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function getVal(){
    if(password!==confirm){
      return;
    }
       axios
      .post("http://localhost/fWPD/ConnectDB.php",
      {
        username: fullname,
        email: email,
        password: password
      })
      .then((res) => {
        //console.log("Response:", res.data);
        alert(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }


  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Register</h2>

        <input
          type="text"
          placeholder="FullName"
          value={fullname}
          onChange={e => setfullname(e.target.value)}
          className="register-input"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="register-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="register-input"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          className="register-input"
        />

        <div className="register-terms">
          <input
            type="checkbox"
            id="terms"
            checked={acceptedTerms}
            onChange={() => setAcceptedTerms(!acceptedTerms)}
          />
          <label htmlFor="terms">
            I accept the Terms of Use & Privacy Policy.
          </label>
        </div>

        <button className="register-btn" name='btnreg' onClick={getVal}>
          Register Now
        </button>

        <p className="register-footer">
          <small>
            Already have an account?{" "}
            <span className="register-link" onClick={onShowLogin}>
              Sign in
            </span>
          </small>
        </p>
      </div>
    </div>
  );
}

export default Register;

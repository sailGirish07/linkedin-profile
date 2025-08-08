import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignupForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleSignup = async (e) => {
  e.preventDefault();
  const trimmedUsername = username.trim().toLowerCase();

  const res = await fetch(`http://localhost:5000/users?username=${trimmedUsername}`);
  const existingUsers = await res.json();

  if (existingUsers.length > 0) {
    alert("User already exists");
    return;
  }

  // Create new user and get the new id
  const response = await fetch("http://localhost:5000/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: trimmedUsername, password })
  });

  const newUser = await response.json();

  // Redirect to AddInfo page with new user id
  navigate(`/add-info/${newUser.id}`);
};


  return (
    <div className="signup-form-container">
      <form className="signup-form" onSubmit={handleSignup}>
        <label>User Name :</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="signup-inp" />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="signup-inp" />
        <button className="signup-btn" type="submit">Join</button>
      </form>
      <p className="already-login">
        Already on LinkedIn? <Link to="/">Sign in</Link>
      </p>
    </div>
  );
}

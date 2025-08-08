import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Forgot.css";

export default function ForgotPass() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleReset = async () => {
    if (!username.trim()) {
      alert("Please enter your username");
      return;
    }

    if (!password.trim() || !confirm.trim()) {
      alert("Please enter and confirm your new password");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      // 1. Check if user exists
      const res = await fetch(
        `http://localhost:5000/users?username=${username.trim().toLowerCase()}`
      );
      const users = await res.json();

      if (users.length === 0) {
        alert("No user found with that username");
        setLoading(false);
        return;
      }

      const user = users[0];

      // 2. Update the password
      const updateRes = await fetch(`http://localhost:5000/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });

      if (!updateRes.ok) {
        throw new Error("Failed to update password");
      }

      alert("Password updated successfully. Please log in.");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <h1 className="forgot-head">Forgot Password</h1>

      <input type="text" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} className="forgot-inp" />
      <input type="password" placeholder="New Password" value={password} onChange={(e) => setPassword(e.target.value)} className="forgot-inp" />
      <input type="password" placeholder="Confirm Password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="forgot-inp" />
      <button onClick={handleReset} className="forgot-btn" disabled={loading}>
        {loading ? "Updating..." : "Next"}
      </button>
      <button onClick={() => navigate(-1)} className="back-btn" disabled={loading}>
        Back
      </button>
    </div>
  );
}

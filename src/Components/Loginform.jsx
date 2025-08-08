import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const trimmedUsername = username.trim().toLowerCase();

    const res = await fetch(`http://localhost:5000/users?username=${trimmedUsername}&password=${password}`);
    const data = await res.json();

    if (data.length > 0) {
      localStorage.setItem("auth", JSON.stringify({ loggedIn: true, user: data[0] }));
      navigate("/home");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-form-container">
      <form className="login-form" onSubmit={handleLogin}>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="login-inp" />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="login-inp" />
        <Link to="/forgot" className="forgot-pass">Forgot password?</Link>
        <button className="login-btn" type="submit">Sign in</button>
        <p className="join-now">
          New here? <Link to="/signup">Join now</Link>
        </p>
      </form>
    </div>
  );
}

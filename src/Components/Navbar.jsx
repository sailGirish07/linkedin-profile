import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth"));

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  if (!auth || !auth.loggedIn) return null;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        Welcome, <span className="username">{auth.user.username}</span>
      </div>
      <div className="navbar-right">
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

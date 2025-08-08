import React from "react";
import LoginForm from "./Loginform";
import '../Styles/Login.css'; 

export default function Login() {
  return (
    <div className="login-container">
      <h1 className="login-head">Sign in</h1>
      <LoginForm />
    </div>
  );
}

import React from "react";
import SignupForm from '../Components/SignupForm';
import '../Styles/Signup.css'; // Import CSS file

export default function Signup() {
  return (
    <div className="signup-container">
      <h1 className="signup-head">Make the most of your professional life</h1>
      <SignupForm />
    </div>
  );
}

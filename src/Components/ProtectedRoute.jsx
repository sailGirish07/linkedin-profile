import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const auth = JSON.parse(localStorage.getItem("auth"));
  if (!auth || !auth.loggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
}

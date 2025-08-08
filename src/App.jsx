import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Signup from "./components/Signup";
import ForgotPass from "./Components/ForgotPass";
import Home from "./Components/Home";
import ProtectedRoute from "./Components/ProtectedRoute";
import AddInfo from "./Components/AddInfo";
import UserDetail from "./Components/UserDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<ForgotPass />} />
        <Route path="/home" element={<ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/add-info/:id" element={<AddInfo />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </Router>
  );
}

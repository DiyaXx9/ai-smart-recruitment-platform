import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import ResumeUpload from "./pages/ResumeUpload";
import Dashboard from "./pages/Dashboard";

function App() {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Upload */}
        <Route
          path="/upload"
          element={
            isLoggedIn ? <ResumeUpload /> : <Navigate to="/login" />
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? <Dashboard /> : <Navigate to="/login" />
          }
        />

        {/* Default Redirect */}
        <Route
          path="*"
          element={
            <Navigate to={isLoggedIn ? "/upload" : "/login"} />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
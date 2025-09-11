import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobListing from "./pages/JobListing";
import JobDetail from "./pages/JobDetail";
import EmployerDashboard from "./pages/EmployerDashboard";
import MyApplications from "./pages/MyApplication";
import AdminDashboard from "./pages/AdminDashboard"; // ✅ Import Admin Dashboard

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const role = localStorage.getItem("role"); // Get user role from login

  if (allowedRoles && !allowedRoles.includes(role)) {
    // If role is not allowed, redirect based on role
    if (role === "Employer") return <Navigate to="/EmployerDashboard" />;
    if (role === "JobSeeker") return <Navigate to="/jobs" />;
    if (role === "Admin") return <Navigate to="/admin-dashboard" />;
    return <Navigate to="/" />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Employer Dashboard - Only Employer */}
        <Route
          path="/EmployerDashboard"
          element={
            <ProtectedRoute allowedRoles={["Employer"]}>
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Job Listings - Only Job Seeker */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRoles={["JobSeeker"]}>
              <JobListing />
            </ProtectedRoute>
          }
        />

        {/* Job Details - Only Job Seeker */}
        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute allowedRoles={["JobSeeker"]}>
              <JobDetail />
            </ProtectedRoute>
          }
        />

        {/* My Applications - Only Job Seeker */}
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRoles={["JobSeeker"]}>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        {/* ✅ Admin Dashboard - Only Admin */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;

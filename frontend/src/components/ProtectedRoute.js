import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication
 * Redirects to /login if user is not authenticated
 * 
 * Usage:
 * <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem("role");

  const isUserAuthenticated = !!token;
  console.log(`🔒 ProtectedRoute check: token=${!!token}, role=${role}, requiredRole=${requiredRole}`);

  if (!isUserAuthenticated) {
    return (
      <Navigate 
        to={role === "admin" ? "/admin-login" : "/login"} 
        replace 
      />
    );
  }

  if (requiredRole && role !== requiredRole) {
    return (
      <Navigate 
        to={role === "admin" ? "/admin" : "/jobs"} 
        replace 
      />
    );
  }

  return children;
};
export default ProtectedRoute;

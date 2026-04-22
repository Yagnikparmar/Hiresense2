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
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const token = localStorage.getItem('token');

  // Check if user is authenticated (both Redux state and localStorage token)
  const isUserAuthenticated = isAuthenticated && token;

  // If not authenticated, redirect to login
  if (!isUserAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If role is required, check if user has that role
  if (requiredRole && user?.role !== requiredRole) {
    // Only log in development to avoid noisy browser console output
    if (process.env.NODE_ENV === 'development') {
      console.warn(`ProtectedRoute: User role '${user?.role}' cannot access '${requiredRole}' route.`);
    }

    const redirectPath = user?.role === 'admin' ? '/dashboard' : '/jobs';
    return <Navigate to={redirectPath} replace />;
  }

  // User is authenticated, render the component
  return children;
};

export default ProtectedRoute;

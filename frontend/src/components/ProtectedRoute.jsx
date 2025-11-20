import React from 'react';
import { Navigate } from 'react-router-dom';
import { mockAuth } from '../mockData';

const ProtectedRoute = ({ children, requiredRole }) => {
  const isAuthenticated = mockAuth.isAuthenticated();
  const userRole = mockAuth.getRole();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    // Redirect to appropriate dashboard based on role
    const redirectPath = userRole === 'patient' ? '/patient/dashboard' : '/doctor/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default ProtectedRoute;

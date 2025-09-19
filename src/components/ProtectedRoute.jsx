import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/" />;
  }

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const roles = payload.roles || [];
    if (requiredRole && !roles.includes(requiredRole)) {
      return <Navigate to="/user" />;
    }
  } catch (e) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;

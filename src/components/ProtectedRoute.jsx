import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Brain } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="fixed inset-0 w-full h-full bg-[#030306] z-[99999] flex flex-col items-center justify-center">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-white/5 border-t-primary-500 animate-spin" />
          <Brain className="w-6 h-6 text-primary-400 animate-pulse" />
        </div>
      </div>
    );
  }

  // Redirect to login if user session is not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

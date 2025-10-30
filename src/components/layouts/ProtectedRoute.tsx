// src/components/layouts/ProtectedRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import type { UserRole } from '../../contexts/AuthContext';


interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    // Tampilkan loader saat memeriksa otentikasi
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-xl text-gray-600">Memuat...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Jika belum login, redirect ke halaman login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Jika login, tapi tidak punya hak akses yang sesuai
    return (
      <div className="flex items-center justify-center h-screen bg-red-100">
        <p className="text-xl text-red-700">Akses Ditolak. Anda tidak memiliki izin ({user.role}).</p>
      </div>
    );
  }

  // Jika semua lolos, render halaman yang diminta
  return <Outlet />;
};

export default ProtectedRoute;
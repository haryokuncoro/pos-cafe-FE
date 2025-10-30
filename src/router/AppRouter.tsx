// src/router/AppRouter.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import LoginPage from '../modules/Auth/pages/LoginPage';
import ProtectedRoute from '../components/layouts/ProtectedRoute';
import type { UserRole } from '../types/user';

// Dummy Pages/Modules
const POSPage = () => <h2 className="p-8">POS Transaction System (Role: Kasir/Admin)</h2>;
const AdminPage = () => <h2 className="p-8">Admin/Owner Dashboard & Reports (Role: Admin/Owner)</h2>;
const KDSPage = () => <h2 className="p-8">Kitchen Display System (Role: Barista)</h2>;

const AppRouter = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes - Membutuhkan Login */}
        <Route element={<ProtectedRoute allowedRoles={['kasir', 'admin', 'owner']} />}>
          <Route path="/pos" element={<POSPage />} />
        </Route>
        
        {/* Protected Routes - Membutuhkan Role TERTENTU */}
        <Route element={<ProtectedRoute allowedRoles={['admin', 'owner']} />}>
          <Route path="/" element={<AdminPage />} />
          <Route path="/reports" element={<h2>Laporan Penjualan</h2>} />
          <Route path="/users" element={<h2>User Management</h2>} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['barista', 'admin']} />}>
          <Route path="/kds" element={<KDSPage />} />
        </Route>

        {/* Catch All */}
        <Route path="*" element={
            <div className='text-center p-8'>
                <h1 className='text-4xl font-bold'>404</h1>
                <p>Halaman tidak ditemukan. <a href="/login" className="text-blue-500 hover:underline">Kembali ke Login</a></p>
            </div>
        } />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default AppRouter;
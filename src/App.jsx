import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import PublicLayout from './layouts/PublicLayout';

// Halaman
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import DataManagement from './pages/DataManagement';
import DaftarUMKM from './pages/DaftarUMKM';
import UMKMDetail from './pages/UMKMDetail';
import Kategori from './pages/Kategori';
import Blog from './pages/Blog';
import Login from './pages/Auth/Login';
import ResetPassword from './pages/Auth/ResetPassword';
import Register from './pages/Auth/Register';
import UserManageProduct from './pages/Product/UserManageProduct';

// Placeholder komponen sementara
const ManageProduct = () => <div className="container" style={{padding: '2rem'}}><h2>Kelola Produk (Segera Hadir)</h2></div>;
const Users = () => <div className="container" style={{padding: '2rem'}}><h2>Manajemen User (Segera Hadir)</h2></div>;

/**
 * Komponen Induk (App)
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rute Publik menggunakan PublicLayout (Navbar & Footer) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/daftar-umkm" element={<DaftarUMKM />} />
          <Route path="/kategori" element={<Kategori />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/umkm/:id" element={<UMKMDetail />} />
        </Route>

        {/* Auth Tanpa Navbar Utama */}
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/register" element={<Register />} />
        
        {/* User Dashboard / Logged-in view */}
        <Route path="/user-products" element={<UserManageProduct />} />

        {/* Rute Admin menggunakan AdminLayout */}
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/data-umkm" element={<DataManagement />} />
          <Route path="/users" element={<Users />} />
          <Route path="/products" element={<ManageProduct />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
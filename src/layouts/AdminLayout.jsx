import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminTopNav from '../components/AdminTopNav';
import Footer from '../components/Footer';

export default function AdminLayout() {
  return (
    <div className="admin-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <AdminTopNav />
      {/* Outlet adalah tempat di mana child routes (Dashboard, Data UMKM, dll) dirender */}
      <main style={{ flex: 1, padding: '2rem 0' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

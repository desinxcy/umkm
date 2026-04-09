import React from 'react';
import { NavLink } from 'react-router-dom';
import { Building2, UserCircle } from 'lucide-react';
import '../styles/AdminTopNav.css';

export default function AdminTopNav() {
  return (
    <nav className="admin-topnav">
      <div className="container admin-topnav-container">
        {/* Lencana/Logo di Kiri */}
        <div className="admin-topnav-brand">
          <div className="brand-logo">
            <Building2 size={24} color="#ffffff" fill="#2563eb" />
          </div>
          <span className="brand-name">RuangUsaha</span>
        </div>

        {/* Navigasi Tengah */}
        <div className="admin-topnav-links">
          <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Beranda</NavLink>
          <NavLink to="/data-umkm" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Data UMKM</NavLink>
          <NavLink to="/users" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>User Accounts</NavLink>
        </div>

        {/* Profil Kanan */}
        <div className="admin-topnav-profile">
          <div className="profile-info">
            <span className="profile-name">Fauzan</span>
            <span className="profile-role">Admin</span>
          </div>
          <UserCircle size={36} className="profile-avatar" />
        </div>
      </div>
    </nav>
  );
}

import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="public-navbar">
      <div className="container public-navbar-container">
        {/* Brand Kiri */}
        <div className="navbar-brand">
          <Link to="/">
            <div className="brand-logo">
              <Building2 size={22} color="#ffffff" fill="#2563eb" />
            </div>
            <span className="brand-name">RuangUsaha</span>
          </Link>
        </div>

        {/* Navigasi Tengah */}
        <div className="navbar-links">
          <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Beranda</NavLink>
          <NavLink to="/daftar-umkm" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Daftar UMKM</NavLink>
          <NavLink to="/kategori" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Kategori</NavLink>
          <NavLink to="/blog" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Blog</NavLink>
        </div>

        {/* Action Kanan */}
        <div className="navbar-action">
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', borderRadius: '8px' }}>
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

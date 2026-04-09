// src/components/UserNavbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, User as UserIcon } from 'lucide-react';
import '../styles/Register.css';

export default function UserNavbar() {
  return (
    <nav className="user-navbar">
      <Link to="/" className="user-nav-left">
        <div className="user-brand-logo">
          <Building2 size={24} color="#ffffff" strokeWidth={1.5} />
        </div>
        <span className="user-nav-brand">RuangUsaha</span>
      </Link>
      <div className="user-nav-right">
        <div className="user-info">
          <span className="user-name">Fauzan</span>
          <span className="user-role">Business Owner</span>
        </div>
        <div className="user-avatar">
          <UserIcon size={24} color="#94a3b8" />
        </div>
      </div>
    </nav>
  );
}

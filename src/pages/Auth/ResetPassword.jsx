import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ChevronLeft, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import '../../styles/Auth.css';

export default function ResetPassword() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-container reset">
        <div className="auth-reset-content">
          {!isSuccess ? (
            <div className="auth-reset-left" style={{ margin: '0 auto', maxWidth: '400px', width: '100%' }}>
              <Link to="/" className="auth-brand">
                <div className="brand-logo" style={{ background: 'var(--primary)', padding: '0.4rem', borderRadius: '6px' }}>
                  <Building2 size={20} color="#ffffff" />
                </div>
                <span className="auth-brand-name">RuangUsaha</span>
              </Link>
              
              <Link to="/login" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', textDecoration: 'none', marginBottom: '2.5rem', fontSize: '0.9rem' }}>
                <ChevronLeft size={16} /> Kembali
              </Link>

              <div className="auth-header">
                <h1 className="auth-title">Set a New Password</h1>
                <p className="auth-subtitle">Your new password must be different from previously used passwords.</p>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label>Password Baru</label>
                  <div className="input-icon-wrapper">
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      className="auth-input no-icon" 
                      placeholder="Enter your new password" 
                    />
                    <button 
                      type="button" 
                      className="toggle-pw" 
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <span className="auth-small-text">Minimum 8 characters, include one number and one symbol.</span>
                </div>

                <div className="form-group" style={{ marginTop: '0.5rem' }}>
                  <label>Konfirmasi Password Baru</label>
                  <div className="input-icon-wrapper">
                    <input 
                      type={showConfirm ? 'text' : 'password'} 
                      className="auth-input no-icon" 
                      placeholder="Confirm your new password" 
                    />
                    <button 
                      type="button" 
                      className="toggle-pw" 
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="auth-submit" style={{ marginTop: '1rem' }}>Atur Ulang Password</button>
              </form>
              
              <div className="auth-copyright" style={{ position: 'static', marginTop: '4rem' }}>
                © 2025 RuangUsaha. All Rights Reserved.
              </div>
            </div>
          ) : (
            <div className="auth-reset-right" style={{ margin: '0 auto', maxWidth: '400px', width: '100%' }}>
              <Link to="/" className="auth-brand" style={{ marginBottom: '3rem' }}>
                <div className="brand-logo" style={{ background: 'var(--primary)', padding: '0.4rem', borderRadius: '6px' }}>
                  <Building2 size={20} color="#ffffff" />
                </div>
                <span className="auth-brand-name">RuangUsaha</span>
              </Link>
              
              <div className="auth-box">
                <div className="auth-success-icon">
                  <CheckCircle2 size={36} />
                </div>
                <h1 className="auth-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Password Anda<br/>berhasil diubah!</h1>
                <p className="auth-subtitle" style={{ marginBottom: '2rem', lineHeight: '1.5' }}>
                  Anda sekarang dapat masuk<br/>menggunakan password baru Anda.
                </p>
                <Link to="/login" className="auth-submit" style={{ textDecoration: 'none' }}>
                  Kembali ke Halaman Login
                </Link>
              </div>

              <div className="auth-copyright" style={{ position: 'static', marginTop: '6rem' }}>
                © 2025 RuangUsaha. All Rights Reserved.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

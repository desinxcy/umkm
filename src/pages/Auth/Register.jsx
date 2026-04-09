// src/pages/Auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { 
  Building2, ChevronLeft, Upload, CheckCircle2, Hourglass, User as UserIcon, Link2, BookOpen, Edit, BadgeCheck, ArrowRight, PlusCircle
} from 'lucide-react';
import '../../styles/Register.css';

// User Navbar Component (Tergabung di sini spesifik untuk state Sukses)
const UserNavbar = () => (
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

export default function Register() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // Handlers untuk navigasi alur registrasi simulasi
  const goToStep2 = (e) => { e.preventDefault(); setStep(2); };
  const goToStep3 = (e) => { e.preventDefault(); setStep(3); };
  const goToStep4 = () => setStep(4);

  // Render konten utama berdasarkan step
  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="register-back">
              <Link to="/login"><ChevronLeft size={20} /> Kembali</Link>
            </div>
            
            <div className="register-heading-section">
              <h1 className="register-title">Bergabung Bersama RuangUsaha!</h1>
              <p className="register-subtitle">Buat akun untuk memperluas jangkauan bisnismu dan dikenal oleh masyarakat Bontang.</p>
            </div>

            <div className="register-box">
              <form className="register-form" onSubmit={goToStep2}>
                <div className="r-form-group">
                  <label>Nama Lengkap</label>
                  <input type="text" className="r-input" required />
                </div>
                <div className="r-form-group">
                  <label>Email</label>
                  <input type="email" className="r-input" required />
                </div>
                <div className="r-form-group">
                  <label>Nomor Telepon</label>
                  <input type="tel" className="r-input" required />
                </div>
                <div className="r-form-group">
                  <label>Password</label>
                  <input type="password" className="r-input" required />
                </div>
                <div className="r-form-group">
                  <label>Konfirmasi Password</label>
                  <input type="password" className="r-input" required />
                </div>
                <button type="submit" className="r-submit-btn" style={{marginTop: '1.5rem'}}>Selanjutnya</button>
              </form>
              <div className="r-login-link">
                Sudah punya akun? <Link to="/login">Masuk di sini</Link>
              </div>
            </div>
          </>
        );

      case 2:
        return (
          <>
            <div className="register-back">
              <Link to="#" onClick={() => setStep(1)}><ChevronLeft size={20} /> Kembali</Link>
            </div>
            
            <div className="register-heading-section">
              <h1 className="register-title">Bergabung Bersama RuangUsaha!</h1>
              <p className="register-subtitle">Bergabunglah dengan RuangUsaha untuk memperluas jangkauan bisnismu dan dikenal oleh masyarakat Bontang.</p>
            </div>

            <div className="register-box large">
              <h3 style={{textAlign: 'center', marginBottom: '2.5rem', fontSize: '1.25rem'}}>Formulir Pendaftaran Usaha</h3>
              <form className="register-form" onSubmit={goToStep3}>
                <div className="r-form-row">
                  <div className="r-form-group">
                    <label>Nama Usaha <span>*</span></label>
                    <input type="text" className="r-input" placeholder="Contoh: Kedai Kopi Senja" required />
                  </div>
                  <div className="r-form-group">
                    <label>Kategori Usaha <span>*</span></label>
                    <select className="r-select" required>
                      <option value="">Pilih Kategori</option>
                      <option value="kuliner">Kuliner</option>
                      <option value="jasa">Jasa</option>
                      <option value="kriya">Kriya</option>
                    </select>
                  </div>
                </div>

                <div className="r-form-group">
                  <label>Deskripsi Singkat Usaha <span>*</span></label>
                  <textarea className="r-textarea" placeholder="Jelaskan secara singkat tentang usaha Anda..." required></textarea>
                </div>

                <div className="r-form-group">
                  <label>Alamat Lengkap <span>*</span></label>
                  <input type="text" className="r-input" placeholder="Jalan, Kelurahan, Kecamatan, Kota" required />
                </div>

                <div className="r-form-row">
                  <div className="r-form-group">
                    <label>Jenis UMKM <span>*</span></label>
                    <select className="r-select" required>
                      <option value="">Pilih Jenis</option>
                      <option value="mikro">Mikro</option>
                      <option value="kecil">Kecil</option>
                      <option value="menengah">Menengah</option>
                    </select>
                  </div>
                  <div className="r-form-group">
                    <label>Jam Operasional <span>*</span></label>
                    <input type="text" className="r-input" placeholder="Contoh: 09.00 - 21.00 WITA" required />
                  </div>
                </div>

                <div className="r-form-group">
                  <label>Nomor Kontak Usaha / WhatsApp <span>*</span></label>
                  <input type="tel" className="r-input" placeholder="081234567890" required />
                </div>

                <div className="r-form-group">
                  <label>Upload Logo / Foto Usaha <span>*</span></label>
                  <div className="r-upload-btn">
                    <Upload size={32} />
                    <div className="r-upload-text"><span>Klik untuk upload</span> atau seret dan lepas</div>
                    <div className="r-upload-subtext">PNG, JPG, PDF (maks. 5MB)</div>
                  </div>
                </div>

                <div className="r-form-group">
                  <label>Tautan Social Media (opsional)</label>
                  <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
                    <Link2 size={18} style={{position: 'absolute', left: '1rem', color: '#94a3b8'}} />
                    <input type="url" className="r-input" style={{paddingLeft: '2.8rem'}} placeholder="https://instagram.com/namausaha" />
                  </div>
                </div>

                <button type="submit" className="r-submit-btn" style={{marginTop: '1.5rem'}}>Selesai</button>
              </form>
            </div>
          </>
        );
        
      case 3:
        return (
          <div className="success-container" style={{marginTop: '5rem'}}>
            <div className="success-icon-wrap gray">
              <Hourglass size={44} />
              <div className="success-badge">
                <CheckCircle2 size={28} color="#10b981" fill="#fff" />
              </div>
            </div>
            <h1 className="success-title">Pendaftaran Berhasil Terkirim</h1>
            <p className="success-desc">
              Terima kasih telah mendaftar! Akun UMKM Anda sedang dalam<br/>
              proses verifikasi oleh tim admin kami. Kami akan memberitahu Anda<br/>
              via email segera setelah akun Anda aktif.
            </p>
            <div className="success-actions">
              <button type="button" className="r-submit-btn" style={{margin: 0, padding: '0.85rem 2rem', width: 'auto'}} onClick={() => navigate('/')}>Kembali ke Beranda</button>
              <button type="button" className="btn-outline" onClick={goToStep4}>Lihat Status Verifikasi</button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="register-box large" style={{margin: 'auto', textAlign: 'center', marginTop: '3rem', padding: '4rem 3rem'}}>
            <div className="success-container" style={{maxWidth: '100%'}}>
              <div className="success-icon-wrap blue" style={{margin: '0 auto 2rem auto'}}>
                <BadgeCheck size={52} />
              </div>
              <h1 className="success-title" style={{fontSize: '2rem'}}>Pendaftaran Diterima!</h1>
              <p className="success-desc" style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                Selamat! Akun UMKM Anda telah berhasil diverifikasi dan aktif.<br/>
                Anda sekarang memiliki akses penuh untuk mengembangkan<br/>
                usaha Anda di platform <span style={{color: 'var(--primary)', fontWeight: '600'}}>RuangUsaha Bontang</span>.
              </p>
              <p className="success-desc" style={{fontSize: '0.95rem', marginBottom: '2.5rem'}}>
                Jelajahi fitur dashboard untuk melihat analitik, mengelola inventaris, dan terhubung<br/>dengan pelanggan baru.
              </p>
              
              <Link to="/user-products" className="r-submit-btn" style={{textDecoration: 'none', display: 'inline-flex', width: 'auto', padding: '0.9rem 2.5rem', gap: '0.5rem', alignItems: 'center', margin: '0 auto 1rem auto'}}>
                Pergi ke Dashboard Saya <ArrowRight size={18} />
              </Link>
              
              <div className="success-links">
                <Link to="#" className="s-link"><Edit size={18} /> Kelola Profil Usaha</Link>
                <Link to="#" className="s-link"><PlusCircle size={18} /> Tambah Produk Pertama</Link>
                <Link to="#" className="s-link"><BookOpen size={18} /> Panduan Pengguna</Link>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="register-page">
      {/* Navbar kondisional berdasarkan step */}
      {(step === 1 || step === 2) ? <Navbar /> : <UserNavbar />}
      
      <main className="register-main">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}

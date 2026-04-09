import React from 'react';
import { Search } from 'lucide-react';
import '../styles/LandingPage.css';

export default function LandingPage() {
  const umkmList = [
    { name: 'Rocket Chicken', logo: 'R' },
    { name: 'Angkringan Alfi', logo: 'A' },
    { name: 'Mie Gacoan', logo: 'M' },
    { name: 'Susu Setia', logo: 'S' },
    { name: 'Jokam Haircut', logo: 'J' },
    { name: 'Pamit Coffee', logo: 'P' },
  ];

  const categories = [
    { name: 'Kuliner & Makanan', desc: 'Berbagai usaha yang bergerak di bidang kuliner.', icon: '🍽️' },
    { name: 'Fashion & Aksesoris', desc: 'UMKM yang berfokus pada penjualan pakaian.', icon: '👗' },
    { name: 'Kecantikan & Kesehatan', desc: 'Usaha di bidang perawatan dan kosmetik.', icon: '🌱' },
    { name: 'Jasa & Layanan', desc: 'Menyediakan jasa dan layanan profesional.', icon: '🔧' },
    { name: 'Kerajinan & Industri Rumah', desc: 'Karya kreatif yang dibuat dengan sentuhan lokal.', icon: '🎨' },
    { name: 'Pertanian & Peternakan', desc: 'Pengelolaan hasil pertanian dan peternakan.', icon: '🚜' }
  ];

  const blogs = [
    {
      title: 'Kesadaran Bayar Retribusi Masih Rendah',
      source: 'PPID SETDA, Bontang - Di tengah upaya Pemerintah Kota (Pemkot) Bontang...',
      date: '11 November 2025'
    },
    {
      title: 'Wawali Agus Haris: Pemerintah Bangun Infrastruktur',
      source: 'PPID SETDA, Bontang - Di tengah maraknya tantangan sosial seperti judi online dan jeratan...',
      date: '2 November 2025'
    },
    {
      title: 'Pabrik Soda Ash Pertama Hadir di Bontang',
      source: 'PPID SETDA, Bontang - Kota Bontang kembali mencatat sejarah penting bagi industri...',
      date: '31 October 2025'
    }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section text-center-mobile">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Satu <span className="text-primary">Platform</span>, Seribu Peluang untuk <span className="text-primary">UMKM Bontang.</span>
            </h1>
            <p className="hero-desc">
              Temukan data, profil, dan potensi usaha lokal di satu tempat yang mudah diakses oleh masyarakat dan pelaku bisnis.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-lg">Daftarkan Bisnis Anda</button>
              <button className="btn btn-outline btn-lg ml-3">Lihat UMKM</button>
            </div>
          </div>
          <div className="hero-illustration">
            {/* Visual Placeholder for Illustration */}
            <div className="illustration-wrapper">
              <img src="https://ui-avatars.com/api/?name=UMKM+Illustration&background=f8fafc&color=2563eb&size=400&font-size=0.1" alt="Illustration UMKM" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>

      {/* Daftar UMKM Section */}
      <section className="umkm-section bg-white text-center">
        <div className="container">
          <h2 className="section-title">Daftar UMKM</h2>
          <p className="section-subtitle">Temukan UMKM pilihan di Bontang.</p>
          
          <div className="search-wrapper">
            <input type="text" className="search-input-lg" placeholder="Cari UMKM berdasarkan nama, kategori, atau lokasi..." />
            <button className="search-btn"><Search size={20} /></button>
          </div>

          <div className="umkm-grid">
            {umkmList.map((umkm, idx) => (
              <div key={idx} className="umkm-item">
                <div className="umkm-logo-box">
                  <span className="logo-placeholder">{umkm.logo}</span>
                </div>
                <p className="umkm-name">{umkm.name}</p>
              </div>
            ))}
          </div>

          <button className="btn btn-primary btn-lg mt-5">Lihat Semua UMKM</button>
        </div>
      </section>

      {/* Kategori UMKM Section */}
      <section className="category-section text-center">
        <div className="container">
          <h2 className="section-title">Kategori UMKM</h2>
          <p className="section-subtitle">Jelajahi berbagai sektor usaha yang ada di Bontang.</p>

          <div className="category-grid-landing">
            {categories.map((cat, idx) => (
              <div key={idx} className="cat-card">
                <div className="cat-icon-container">
                  <span className="cat-icon">{cat.icon}</span>
                </div>
                <div className="cat-content text-left">
                  <h3 className="cat-title">{cat.name}</h3>
                  <p className="cat-desc">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog & Berita */}
      <section className="blog-section bg-white text-center">
        <div className="container">
          <h2 className="section-title">Blog & Berita Terkini</h2>
          <p className="section-subtitle">Informasi dan wawasan seputar ekonomi dan UMKM di Bontang.</p>

          <div className="blog-grid">
            {blogs.map((blog, idx) => (
              <div key={idx} className="blog-card text-left">
                <div className="blog-img-placeholder">
                  <span className="text-muted">News Image</span>
                </div>
                <div className="blog-card-body">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-source">{blog.source}</p>
                  <p className="blog-date">{blog.date}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-outline btn-lg mt-5">Lihat Semua Berita</button>
        </div>
      </section>
    </div>
  );
}

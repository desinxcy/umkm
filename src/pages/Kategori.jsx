import React from 'react';
import '../styles/LandingPage.css'; // Kita pinjam CSS dari LandingPage untuk styling grid kategorinya

export default function Kategori() {
  const categories = [
    { name: 'Kuliner & Makanan', desc: 'Berbagai usaha yang bergerak di bidang kuliner.', icon: '🍽️' },
    { name: 'Fashion & Aksesoris', desc: 'UMKM yang berfokus pada penjualan pakaian.', icon: '👗' },
    { name: 'Kecantikan & Kesehatan', desc: 'Usaha di bidang perawatan dan kosmetik.', icon: '🌱' },
    { name: 'Jasa & Layanan', desc: 'Menyediakan jasa dan layanan profesional.', icon: '🔧' },
    { name: 'Kerajinan & Industri Rumah', desc: 'Karya kreatif yang dibuat dengan sentuhan lokal.', icon: '🎨' },
    { name: 'Pertanian & Peternakan', desc: 'Pengelolaan hasil pertanian dan peternakan.', icon: '🚜' }
  ];

  return (
    <div className="kategori-page" style={{ padding: '4rem 0', minHeight: '80vh', backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '3rem' }}>
          <h1 className="section-title">Semua Kategori UMKM</h1>
          <p className="section-subtitle">Temukan layanan dan bisnis lokal berdasarkan kategori.</p>
        </div>
        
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
    </div>
  );
}

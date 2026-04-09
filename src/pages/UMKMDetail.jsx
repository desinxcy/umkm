import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Store, MapPin, Clock, Phone } from 'lucide-react';
import '../styles/UMKMDetail.css';

export default function UMKMDetail() {
  const { id } = useParams();

  const products = [
    { id: 1, name: 'Ayam Lalapan Terb...', category: 'Makanan', price: 'Rp. 13.000', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Ayam Geprek Smac...', category: 'Makanan', price: 'Rp. 13.000', img: 'https://images.unsplash.com/photo-1626082895617-2c6de34f6af3?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Nasi Goreng Receh', category: 'Makanan', price: 'Rp. 13.000', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Indomie Goreng', category: 'Makanan', price: 'Rp. 10.000', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Indomie Kuah Simple', category: 'Makanan', price: 'Rp. 10.000', img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="umkm-detail-page">
      <div className="container">
        <Link to="/daftar-umkm" className="back-btn-simple">
          <ArrowLeft size={16} /> Kembali
        </Link>
        
        {/* Info Card Utama */}
        <div className="umkm-info-card">
          <div className="umkm-logo-large">
            <img src="https://ui-avatars.com/api/?name=Angkringan+Alfi&background=fef3c7&color=d97706&size=200" alt="Logo Angkringan" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }} />
          </div>
          
          <div className="umkm-info-content">
            <h1 className="umkm-title">Angkringan Alfi</h1>
            <p className="umkm-description">
              Angkringan Alfi - Pisangan adalah tempat nongkrong santai dengan suasana ramah dan hangat, cocok untuk semua kalangan. Menyediakan berbagai pilihan makanan dan minuman khas angkringan dengan harga terjangkau, mulai dari Rp5.000 saja. Menu favoritnya meliputi Ayam Geprek, Nasi Goreng, Tahu Crispy, Pisang Keju, dan lain-lain.
            </p>
            
            <div className="umkm-meta-grid">
              <div className="meta-item">
                <Store size={18} className="meta-icon" />
                <span>Kuliner & Makanan</span>
              </div>
              <div className="meta-item">
                <MapPin size={18} className="meta-icon" />
                <span>Satimpo, Bontang Selatan, Bontang</span>
              </div>
              <div className="meta-item">
                <Clock size={18} className="meta-icon" />
                <span>08.00 - 23.00 WITA</span>
              </div>
              <div className="meta-item">
                <Phone size={18} className="meta-icon" />
                <span>08**********</span>
              </div>
            </div>
          </div>
        </div>

        {/* Produk Section */}
        <div className="detail-section">
          <h2 className="section-title-bold">Produk</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-img-box">
                  <img src={product.img} alt={product.name} className="product-img-real" />
                </div>
                <div className="product-info">
                  <h4 className="product-name">{product.name}</h4>
                  <p className="product-category">{product.category}</p>
                  <p className="product-price">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Foto Usaha Section */}
        <div className="detail-section">
          <h2 className="section-title-bold">Foto Usaha</h2>
          <div className="photos-grid">
            <div className="photo-box"><img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80" alt="Foto Usaha 1" className="gallery-img" /></div>
            <div className="photo-box"><img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" alt="Foto Usaha 2" className="gallery-img" /></div>
            <div className="photo-box"><img src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80" alt="Foto Usaha 3" className="gallery-img" /></div>
            <div className="photo-box"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" alt="Foto Usaha 4" className="gallery-img" /></div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

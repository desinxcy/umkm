import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Store, MapPin, Plus } from 'lucide-react';
import '../styles/DaftarUMKM.css';

export default function DaftarUMKM() {
  const umkms = [
    {
      id: 1,
      name: 'Angkringan Alfi',
      location: 'Bontang Selatan',
      tags: [{ text: 'Kuliner', color: 'blue' }, { text: 'Toko Fisik', color: 'green' }],
      image: 'A'
    },
    {
      id: 2,
      name: 'JOKAM Haircuts Gerai 1',
      location: 'Bontang Utara',
      tags: [{ text: 'Jasa', color: 'purple' }, { text: 'Toko Fisik', color: 'green' }],
      image: 'J'
    },
    {
      id: 3,
      name: 'JOKAM Haircuts Gerai 2',
      location: 'Bontang Barat',
      tags: [{ text: 'Jasa', color: 'purple' }, { text: 'Toko Fisik', color: 'green' }],
      image: 'J'
    },
    {
      id: 4,
      name: 'Rocket Chicken',
      location: 'Bontang Selatan',
      tags: [{ text: 'Kuliner', color: 'blue' }, { text: 'Toko Fisik', color: 'green' }],
      image: 'R'
    }
  ];

  return (
    <div className="daftar-umkm-page">
      <div className="container">
        {/* Back Link */}
        <div className="back-link-wrapper">
          <Link to="/" className="back-link-text">
            <ArrowLeft size={16} /> Kembali
          </Link>
        </div>

        {/* Header */}
        <div className="page-header text-center">
          <h1 className="page-title-main">Daftar UMKM Bontang</h1>
          <p className="page-subtitle-main">Jelajahi dan temukan berbagai usaha lokal yang ada di Bontang.</p>
        </div>

        {/* Search Bar */}
        <div className="search-container-large">
          <div className="search-box-large">
            <Search size={20} className="text-muted" />
            <input type="text" placeholder="Cari UMKM berdasarkan nama, kategori, atau lokasi..." />
          </div>
        </div>

        {/* Item count */}
        <div className="item-count-wrapper text-center">
          <p className="item-count-text">
            <Store size={20} className="text-primary mr-2" /> <strong>7</strong> UMKM Telah Terdaftar
          </p>
        </div>

        {/* Controls */}
        <div className="controls-row">
          <button className="btn btn-primary btn-add">
            <Plus size={18} /> Add New UMKM
          </button>
          
          <div className="filters-right">
            <select className="select-control">
              <option>Semua Kategori</option>
              <option>Kuliner</option>
              <option>Jasa</option>
            </select>
            <select className="select-control">
              <option>Urutkan: Terbaru</option>
              <option>A - Z</option>
            </select>
          </div>
        </div>

        {/* Grid UMKM */}
        <div className="umkm-cards-grid">
          {umkms.map((umkm) => (
            <div key={umkm.id} className="umkm-card-detailed">
              <div className="card-img-top">
                <span className="img-placeholder-text">{umkm.image}</span>
              </div>
              <div className="card-body-content">
                <h3 className="card-title-umkm">{umkm.name}</h3>
                <p className="card-location">
                  <MapPin size={14} className="text-danger" /> {umkm.location}
                </p>
                <div className="card-tags">
                  {umkm.tags.map((tag, idx) => (
                    <span key={idx} className={`tag-badge tag-${tag.color}`}>
                      {tag.text}
                    </span>
                  ))}
                </div>
                <Link to={`/umkm/${umkm.id}`} className="btn-light-block w-100 mt-auto text-center" style={{textDecoration: 'none'}}>Lihat Detail</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

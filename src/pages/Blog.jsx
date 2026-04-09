import React from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Blog.css';

export default function Blog() {
  const blogs = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Kesadaran Bayar Retribusi Masih Rendah, Wali Kota Neni Jadikan Digitalisasi Kunci Transparansi Fiskal",
      excerpt: "PPID SETDA, Bontang - Di tengah upaya Pemerintah Kota (Pemkot) Bontang mewujudkan tata kelola yang transparan...",
      date: "11 November 2025"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1541888086925-ebbc31ba19ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Wawali Agus Haris: Pemerintah Bangun Infrastruktur, Ulama Bangun Akhlak Melalui Wirausaha Syariah",
      excerpt: "PPID SETDA, Bontang - Di tengah maraknya tantangan sosial seperti judi online dan jeratan pinjaman online (pinjol), semangat untuk...",
      date: "2 November 2025"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Pabrik Soda Ash Pertama Hadir di Bontang, Wali Kota Neni: Wujud Kemandirian dan Ekonomi Hijau",
      excerpt: "PPID SETDA, Bontang - Kota Bontang kembali mencatat sejarah penting bagi industri nasional. Wali Kota Bontang, Neni Moerniaeni...",
      date: "31 October 2025"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Dorong Produk Lokal Tembus Pasar Modern",
      excerpt: "PPID SETDA, Bontang - Sebanyak 75 pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) Kota Bontang mendapat kesempatan emas untuk...",
      date: "29 October 2025"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Di HUT ke-60 Bankaltimtara, Wali Kota dan Wawali Kompak Ajak Perbankan",
      excerpt: "PPID SETDA, Bontang - Perayaan Hari Ulang Tahun (HUT) ke-60 Bankaltimtara menjadi momen refleksi dan penguatan sinergi antara...",
      date: "14 October 2025"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Ekonomi Dan UMKM",
      title: "Pemkot Bontang Ajak Pelajar Jadi Motor Penggerak Kemandirian Daerah",
      excerpt: "PPID SETDA, Bontang - Wajah-wajah ceria penuh antusias dari para pelajar SMA/SMK se-Kota Bontang memadati Pendopo Rumah...",
      date: "27 September 2025"
    }
  ];

  return (
    <div className="blog-container">
      <div className="back-link" style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600', textDecoration: 'none', fontSize: '0.95rem' }}>
          <ChevronLeft size={18} /> Kembali
        </Link>
      </div>

      <div className="blog-header">
        <h1>Berita & Blog Terkini</h1>
        <p>Informasi dan wawasan terbaru seputar dunia usaha, ekonomi, dan pemberdayaan UMKM di Bontang.</p>
      </div>

      <div className="blog-controls">
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Cari artikel..." />
        </div>
        
        <div className="filter-controls">
          <select className="filter-select">
            <option>Semua Kategori</option>
            <option>Ekonomi Dan UMKM</option>
            <option>Inspirasi Bisnis</option>
            <option>Teknologi</option>
          </select>
          <select className="filter-select">
            <option>Urutkan: Terbaru</option>
            <option>Terlama</option>
            <option>Terpopuler</option>
          </select>
        </div>
      </div>

      <div className="blog-grid">
        {blogs.map(blog => (
          <div className="blog-card" key={blog.id}>
            <img src={blog.image} alt={blog.title} className="blog-card-image" />
            <div className="blog-card-content">
              <span className="blog-category">{blog.category}</span>
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-excerpt">{blog.excerpt}</p>
              <span className="blog-date">{blog.date}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button className="page-btn"><ChevronLeft size={18} /></button>
        <button className="page-btn active">1</button>
        <button className="page-btn">2</button>
        <button className="page-btn"><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

import React from 'react';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="global-footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand & Deskripsi */}
          <div className="footer-column brand-column">
            <h3 className="footer-brand">RuangUsaha</h3>
            <p className="footer-desc">
              Menghubungkan dan memberdayakan usaha lokal di Bontang.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Twitter">X</a>
            </div>
          </div>

          {/* Perusahaan */}
          <div className="footer-column">
            <h4 className="column-title">Perusahaan</h4>
            <ul className="footer-links">
              <li><a href="#">Tentang Kami</a></li>
              <li><a href="#">Kontak</a></li>
              <li><a href="#">Hubungan</a></li>
            </ul>
          </div>

          {/* Tautan Cepat */}
          <div className="footer-column">
            <h4 className="column-title">Tautan Cepat</h4>
            <ul className="footer-links">
              <li><a href="#">Bagian UMKM</a></li>
              <li><a href="#">Lacak Pesanan</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-column">
            <h4 className="column-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="#">Syarat & Ketentuan</a></li>
              <li><a href="#">Kebijakan Privasi</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 RuangUsaha. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

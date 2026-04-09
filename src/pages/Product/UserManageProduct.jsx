// src/pages/Product/UserManageProduct.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import UserNavbar from '../../components/UserNavbar';
import Footer from '../../components/Footer';
import { ChevronLeft, Plus, ImagePlus, Edit3, Trash2, FileImage } from 'lucide-react';
import '../../styles/ManageProduct.css';

export default function UserManageProduct() {
  const [view, setView] = useState('list'); // 'list', 'add', 'edit'

  const dummyProducts = [
    { id: 1, name: 'Ayam Lalapan Terbang', cat: 'Makanan', price: 'Rp 13.000', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 2, name: 'Ayam Geprek Smackdown', cat: 'Makanan', price: 'Rp 13.000', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 3, name: 'Nasi Goreng Receh', cat: 'Makanan', price: 'Rp 13.000', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 4, name: 'Indomie Goreng', cat: 'Makanan', price: 'Rp 13.000', img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 5, name: 'Indomie Kuah Simpel', cat: 'Makanan', price: 'Rp 10.000', img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 6, name: 'Good Day', cat: 'Minuman', price: 'Rp 6.000', img: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { id: 7, name: 'Energen', cat: 'Minuman', price: 'Rp 6.000', img: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
  ];

  const dummyGallery = [
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
  ];

  const renderList = () => (
    <div className="mp-content-wrapper">
      <div className="mp-header">
        <h1 className="mp-title">Kelola Produk & Foto</h1>
      </div>
      
      <div className="mp-split-view">
        <div className="mp-col-left">
          <div className="mp-section-header">
            <h2 className="mp-section-title">Daftar Produk</h2>
            <button className="mp-btn-add" onClick={() => setView('add')}>
              <Plus size={16} strokeWidth={3} /> Tambah Produk Baru
            </button>
          </div>
          
          <div className="mp-list-group">
            {dummyProducts.map(p => (
              <div className="mp-list-item" key={p.id}>
                <img src={p.img} alt={p.name} className="mp-item-img" />
                <div className="mp-item-info">
                  <div className="mp-item-title">{p.name}</div>
                  <div className="mp-item-cat">{p.cat}</div>
                  <div className="mp-item-price">{p.price}</div>
                </div>
                <div className="mp-item-actions">
                  <button className="mp-action-btn edit" onClick={() => setView('edit')}>
                    <Edit3 size={18} />
                  </button>
                  <button className="mp-action-btn delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mp-col-right">
          <div className="mp-section-header">
            <h2 className="mp-section-title">Galeri Foto Usaha</h2>
            <button className="mp-btn-add outline">
              <ImagePlus size={16} strokeWidth={2.5} /> Tambah Foto Baru
            </button>
          </div>
          
          <div className="mp-gallery-grid">
            {dummyGallery.map((img, idx) => (
              <div className="mp-gallery-item" key={idx}>
                <img src={img} alt={`Gallery ${idx}`} />
              </div>
            ))}
            <div className="mp-gallery-item mp-gallery-upload">
              <ImagePlus size={32} />
              <span>You haven't added any<br/>photos yet.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdd = () => (
    <div className="mp-content-wrapper">
      <Link to="#" onClick={(e) => { e.preventDefault(); setView('list'); }} className="mp-back-link">
        <ChevronLeft size={20} /> Kembali
      </Link>
      
      <div className="mp-form-box">
        <div className="mp-form-row">
          <div className="mp-form-group" style={{flex: 1.6}}>
            <h2 style={{fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem'}}>Detail Produk</h2>
            <div className="mp-form-group">
              <label className="mp-form-label">Nama Produk</label>
              <input type="text" className="mp-input" placeholder="Masukkan nama produk" />
            </div>
            
            <div className="mp-form-row">
              <div className="mp-form-group">
                <label className="mp-form-label">Harga</label>
                <input type="text" className="mp-input" placeholder="Rp 0" />
              </div>
              <div className="mp-form-group">
                <label className="mp-form-label">Kategori Produk</label>
                <select className="mp-select">
                  <option value="">Pilih Kategori</option>
                  <option value="makanan">Makanan</option>
                  <option value="minuman">Minuman</option>
                  <option value="snack">Makanan Ringan</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mp-form-group" style={{flex: 1}}>
            <h2 style={{fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem'}}>Foto Produk</h2>
            <div className="mp-upload-box">
              <FileImage size={32} />
              <div className="mp-upload-text"><span>Klik untuk upload</span><br/>atau seret file</div>
              <div className="mp-upload-subtext" style={{marginTop: '0.4rem'}}>PNG, JPG, GIF (MAX.<br/>800x400px)</div>
            </div>
          </div>
        </div>
        
        <div className="mp-form-actions">
          <button className="mp-btn-cancel" onClick={() => setView('list')}>Batalkan</button>
          <button className="mp-btn-save" onClick={() => setView('list')}>Tambah Produk</button>
        </div>
      </div>
    </div>
  );

  const renderEdit = () => (
    <div className="mp-content-wrapper">
      <Link to="#" onClick={(e) => { e.preventDefault(); setView('list'); }} className="mp-back-link">
        <ChevronLeft size={20} /> Kembali
      </Link>
      
      <div className="mp-header">
        <h1 className="mp-title">Edit Produk</h1>
        <p className="mp-subtitle">Perbarui detail produk Anda di bawah ini.</p>
      </div>
      
      <div className="mp-form-box" style={{maxWidth: '850px'}}>
        <div className="mp-form-row">
          <div className="mp-form-group">
            <label className="mp-form-label">Nama Produk</label>
            <input type="text" className="mp-input" defaultValue="Keripik Singkong Balado" />
          </div>
          <div className="mp-form-group">
            <label className="mp-form-label">Kategori Produk</label>
            <select className="mp-select" defaultValue="snack">
              <option value="makanan">Makanan</option>
              <option value="minuman">Minuman</option>
              <option value="snack">Makanan Ringan</option>
            </select>
          </div>
        </div>

        <div className="mp-form-group" style={{maxWidth: '48%'}}>
          <label className="mp-form-label">Harga</label>
          <input type="text" className="mp-input" defaultValue="Rp 15.000" />
        </div>

        <div className="mp-form-group">
          <label className="mp-form-label">Foto Produk</label>
          <div className="mp-upload-box" style={{maxWidth: '220px', minHeight: '180px', padding: '2rem 1rem'}}>
            <ImagePlus size={36} />
            <div className="mp-upload-text" style={{fontSize: '0.85rem', marginTop: '0.5rem', color: '#64748b', fontWeight: 500}}>Upload Foto</div>
          </div>
        </div>
        
        <div className="mp-form-actions">
          <button className="mp-btn-cancel" onClick={() => setView('list')}>Batalkan</button>
          <button className="mp-btn-save" onClick={() => setView('list')}>Simpan Perubahan</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mp-page">
      <UserNavbar />
      
      <main className="mp-main">
        <div className="mp-container">
          {view === 'list' && renderList()}
          {view === 'add' && renderAdd()}
          {view === 'edit' && renderEdit()}
        </div>
      </main>

      <Footer />
    </div>
  );
}

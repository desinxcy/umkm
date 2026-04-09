import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, MoreHorizontal, ArrowLeft } from 'lucide-react';
import '../styles/DataManagement.css';

export default function DataManagement() {
  const data = [
    { id: 1, name: 'Angkringan Alfi', category: 'Kuliner & Makanan', owner: 'Ahmad Sutarji', date: '2023-10-24', status: 'Approved', avatar: 'A' },
    { id: 2, name: 'Milo Demam', category: 'Kuliner & Makanan', owner: 'Citra Lestari', date: '2023-10-23', status: 'Pending', avatar: 'M' },
    { id: 3, name: 'Susu Setia', category: 'Kuliner & Makanan', owner: 'Budi Santoso', date: '2023-10-23', status: 'Approved', avatar: 'S' },
    { id: 4, name: 'Pamil Coffe', category: 'Kuliner & Makanan', owner: 'Reza Fahmi', date: '2023-10-22', status: 'Rejected', avatar: 'P' },
  ];

  return (
    <div className="container data-management-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">UMKM Data Management</h1>
          <p className="page-subtitle">View and approve registered businesses</p>
        </div>
        <Link to="/dashboard" className="back-link">
          <ArrowLeft size={16} />
          Back to Admin Dashboard
        </Link>
      </div>

      <div className="card-clean table-section">
        <div className="table-controls flex justify-between items-center">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by name, email..." className="search-input" />
          </div>
          <div className="action-buttons flex gap-2">
            <button className="btn-icon"><Filter size={16} /> Filter</button>
            <button className="btn-icon"><ArrowUpDown size={16} /> Sort</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>BUSINESS NAME</th>
                <th>CATEGORY</th>
                <th>OWNER</th>
                <th>REGISTRATION DATE</th>
                <th>STATUS</th>
                <th className="text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className={`avatar-circle bg-${item.status.toLowerCase()}`}>{item.avatar}</div>
                      <span className="font-semibold">{item.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{item.category}</td>
                  <td className="text-muted">{item.owner}</td>
                  <td className="text-muted">{item.date}</td>
                  <td>
                    <span className={`status-capsule status-${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="action-more" aria-label="More actions">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination flex justify-between items-center">
          <span className="pagination-info">Showing 1 to 4 of 48 results</span>
          <div className="pagination-controls flex gap-1">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <span className="page-dots">...</span>
            <button className="page-btn">8</button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import '../styles/Dashboard.css';

/**
 * Halaman Dashboard Admin Overview
 */
export default function Dashboard() {
  // Data chart dummy
  const chartData = [
    { name: 'Week 1', registrants: 4 },
    { name: 'Week 2', registrants: 12 },
    { name: 'Week 3', registrants: 8 },
    { name: 'Week 4', registrants: 24 },
    { name: 'Week 5', registrants: 18 }
  ];

  // Data UMKM populer dummy
  const mostViewed = [
    { name: 'Angkringan Alfi', views: '1,514 views' },
    { name: 'Milo Demam', views: '1,217 views' },
    { name: 'Susu Setia', views: '956 views' },
    { name: 'Rocket Chicken', views: '712 views' },
    { name: 'Absari Petshop', views: '419 views' }
  ];

  return (
    <div className="container dashboard-overview">
      <div className="dashboard-header-text">
        <h1>Dashboard Overview</h1>
        <p>Welcome back, Admin! Here's your overview for today.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid-4">
        <div className="stat-card-clean">
          <div className="stat-title">Total UMKM</div>
          <div className="stat-value">07</div>
          <div className="stat-trend trend-up">
            <ArrowUpRight size={14} /> <span>12% this month</span>
          </div>
        </div>
        <div className="stat-card-clean">
          <div className="stat-title">Active Users</div>
          <div className="stat-value">07</div>
          <div className="stat-trend trend-up">
            <ArrowUpRight size={14} /> <span>5% this month</span>
          </div>
        </div>
        <div className="stat-card-clean">
          <div className="stat-title">Products Listed</div>
          <div className="stat-value">24</div>
          <div className="stat-trend trend-up">
            <ArrowUpRight size={14} /> <span>18% this month</span>
          </div>
        </div>
        <div className="stat-card-clean">
          <div className="stat-title">Pending Approvals</div>
          <div className="stat-value">0</div>
          <div className="stat-trend trend-neutral">
            <span>No pending</span>
          </div>
        </div>
      </div>

      {/* Chart and Lists */}
      <div className="dashboard-bottom-grid">
        <div className="chart-card">
          <h2 className="card-title">New UMKM Registrations</h2>
          <p className="card-subtitle">Last 30 Days</p>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="registrants" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="list-card">
          <h2 className="card-title">Most Viewed UMKM</h2>
          <p className="card-subtitle">&nbsp;</p> {/* spacer */}
          <div className="most-viewed-list">
            {mostViewed.map((item, index) => (
              <div key={index} className="most-viewed-item">
                <span className="umkm-name">{item.name}</span>
                <span className="umkm-views">{item.views}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

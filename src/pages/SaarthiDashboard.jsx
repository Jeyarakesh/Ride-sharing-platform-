import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserX, ShieldAlert, Award, TrendingUp, CheckCircle, LogOut } from 'lucide-react';
import './SaarthiDashboard.css';

const SaarthiDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      if (parsed.role !== 'saarthi') {
        navigate('/dashboard');
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <header className="dashboard-header" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="dashboard-title">Saarthi Partner</h2>
          <p className="dashboard-subtitle">{user ? user.name : 'Rahul Kumar'} • ID: S-49{user ? user._id?.slice(-2) : '21'}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="saarthi-badge" style={{ margin: 0 }}>
            ⭐ {user && user.trustScore ? user.trustScore.toFixed(1) : '4.8'}
          </div>
          <button 
            onClick={handleLogout}
            className="btn btn-outline"
            style={{ 
              padding: '0.4rem 0.8rem', 
              fontSize: '0.75rem', 
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              cursor: 'pointer'
            }}
          >
            <LogOut size={12} /> Log Out
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="saarthi-tabs">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={`tab-btn ${activeTab === 'protection' ? 'active' : ''}`} onClick={() => setActiveTab('protection')}>Protection</button>
      </div>

      {activeTab === 'overview' && (
        <div className="tab-content">
          {/* Commission Model */}
          <div className="card saarthi-card">
            <div className="saarthi-card-header">
              <h3>Earnings & Commission</h3>
              <span className="status-badge success">Active</span>
            </div>
            <div className="commission-details">
              <div className="commission-stat">
                <span className="stat-label">Platform Fee (Monthly)</span>
                <span className="stat-value">₹399</span>
              </div>
              <div className="commission-stat highlight">
                <span className="stat-label">Per-Ride Commission</span>
                <span className="stat-value">0%</span>
              </div>
            </div>
            <p className="commission-note">You keep 100% of your ride earnings. Flat fee paid for current cycle.</p>
          </div>

          {/* Route Seniority */}
          <div className="card saarthi-card">
            <div className="saarthi-card-header">
              <h3>Route Seniority</h3>
              <Award size={24} color="#FFB300" />
            </div>
            <p className="seniority-route">Hinjewadi Ph 1 ↔ Wakad</p>
            <p className="seniority-level">Level: <strong>Gold Route Owner</strong> (8 months)</p>
            <p className="seniority-desc">You have priority for morning shift group bookings on this corridor.</p>
          </div>

          {/* Profit-Sharing Pool */}
          <div className="card saarthi-card">
            <div className="saarthi-card-header">
              <h3>Profit-Sharing & Equity</h3>
              <TrendingUp size={20} color="var(--primary)" />
            </div>
            <div className="progress-container">
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '66%' }}></div>
              </div>
              <span className="progress-text">8 / 12 Months</span>
            </div>
            <p className="equity-desc">Complete 12 consecutive months to enter the profit-sharing pool and unlock equity pathways.</p>
          </div>
        </div>
      )}

      {activeTab === 'protection' && (
        <div className="tab-content">
          <div className="card saarthi-card">
            <h3>Driver Protection Tools</h3>
            <p className="protection-desc">You have the right to a safe and respectful working environment.</p>

            <div className="action-list">
              <button className="action-btn warning" onClick={() => alert('Incident reporting flow started.')}>
                <ShieldAlert size={20} />
                <div className="action-text">
                  <strong>Report Incident</strong>
                  <span>Report rude behavior or safety concerns</span>
                </div>
              </button>

              <button className="action-btn danger" onClick={() => alert('Rider block flow started.')}>
                <UserX size={20} />
                <div className="action-text">
                  <strong>Block a Rider</strong>
                  <span>Prevent this rider from joining your future groups</span>
                </div>
              </button>
            </div>
            
            <div className="guarantee-box">
              <CheckCircle size={16} color="#43A047" />
              <span>Three complaints against a rider triggers automatic suspension review.</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SaarthiDashboard;

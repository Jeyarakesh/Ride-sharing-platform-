import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Info, Fuel, LogOut } from 'lucide-react';
import ShiftSelector from '../components/Booking/ShiftSelector';
import LiveTracker from '../components/Safety/LiveTracker';
import WaitlistPanel from '../components/Booking/WaitlistPanel';
import RushBooking from '../components/Booking/RushBooking';
import SubscriptionCard from '../components/Booking/SubscriptionCard';
import './Dashboard.css';

const FUEL_PRICE = 104.21; // ₹ per litre (simulated government index)

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeShift, setActiveShift] = useState('morning');
  const [fare, setFare] = useState(45);
  const [selectedCorridor, setSelectedCorridor] = useState(0);
  const [rideState, setRideState] = useState('browsing'); // browsing | booked | riding
  const [corridors, setCorridors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showPasses, setShowPasses] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      // If driver, redirect to Saarthi dashboard
      if (parsed.role === 'saarthi') {
        navigate('/saarthi-dashboard');
      }
    } else {
      // Redirect to login if not logged in
      navigate('/');
    }
  }, [navigate]);

  // Fetch corridors from the Node.js/MongoDB Backend
  useEffect(() => {
    const fetchCorridors = async () => {
      setLoading(true);
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const response = await fetch(`${baseUrl}/corridors?shift=${activeShift}`);
        const data = await response.json();
        setCorridors(data);
        setSelectedCorridor(0); // Reset selection on shift change
      } catch (err) {
        console.error('Failed to fetch corridors, using fallback data:', err);
        // Fallback mock data in case backend isn't running yet
        setCorridors([
          { id: 'mock1', name: 'Wakad → Hinjewadi Ph 2', saarthisCount: 4, nextDepart: '8 mins', seats: 3, max: 4, trustScore: 4.8 },
          { id: 'mock2', name: 'Kothrud → Hinjewadi Ph 1', saarthisCount: 2, nextDepart: '15 mins', seats: 0, max: 4, trustScore: 4.5 }
        ]);
      }
      setLoading(false);
    };

    fetchCorridors();
  }, [activeShift]);

  const corridor = corridors[selectedCorridor];
  const groupFull = corridor ? corridor.seats === 0 : false;
  const minGroup = 3;
  const floorPrice = Math.round(FUEL_PRICE * 0.35);
  const ceilingPrice = Math.round(FUEL_PRICE * 0.6);

  const handleJoinGroup = async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      await fetch(`${baseUrl}/rides/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ corridorId: corridor.id, fareProposal: fare, userId: user?._id })
      });
    } catch (e) {
      console.error(e);
    }
    setRideState('booked');
    setTimeout(() => setRideState('riding'), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="dashboard-container animate-fade-in">
      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h2 className="dashboard-title">
            {user ? `Hello, ${user.name.split(' ')[0]}` : 'Saarthi'}
          </h2>
          <p className="dashboard-subtitle">Pune City Pilot</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="dashboard-live-badge">
            <span className="live-dot" />
            Live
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

      {/* Shift Selector */}
      <ShiftSelector activeShift={activeShift} onShiftChange={(shift) => {
        setActiveShift(shift);
        setSelectedCorridor(0);
        setRideState('browsing');
      }} />

      {/* Live Tracker (when riding) */}
      <LiveTracker rideActive={rideState === 'riding'} />

      {loading && rideState === 'browsing' ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>Loading corridors...</div>
      ) : (
        <>
          {/* Corridor Selector */}
          {rideState !== 'riding' && corridor && (
            <div className="card corridor-card">
              <div className="corridor-select-row">
                <MapPin size={20} color="var(--primary)" />
                <select
                  className="corridor-select"
                  value={selectedCorridor}
                  onChange={(e) => setSelectedCorridor(Number(e.target.value))}
                >
                  {corridors.map((c, i) => (
                    <option key={c.id} value={i}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="corridor-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="corridor-depart" style={{ display: 'block' }}>Next: {corridor.nextDepart}</span>
                  <span className="corridor-saarthis" style={{ display: 'block' }}>{corridor.saarthisCount || corridor.saarthis} Saarthis</span>
                </div>
                <div className="trust-score-badge">
                  ⭐ {corridor.trustScore} Community Trust
                </div>
              </div>
            </div>
          )}

          {/* Fuel Cost Index */}
          {rideState !== 'riding' && (
            <div className="fuel-index-bar">
              <Fuel size={14} />
              <span>Fuel Index: ₹{FUEL_PRICE}/L</span>
              <span className="fuel-updated">Updated today</span>
            </div>
          )}

          {/* Waitlist Panel (when group is full) */}
          {rideState !== 'riding' && groupFull && (
            <WaitlistPanel groupFull={groupFull} />
          )}

          {/* Group Status */}
          {rideState !== 'riding' && corridor && !groupFull && (
            <div className="card group-card">
              <div className="group-header">
                <h3>Group Status</h3>
                <span className={`group-badge ${corridor.seats >= minGroup ? 'ready' : 'filling'}`}>
                  {corridor.seats >= minGroup ? '✓ Ride Ready' : `${minGroup - corridor.seats} more needed`}
                </span>
              </div>

              <div className="group-avatars">
                {[...Array(corridor.max)].map((_, i) => (
                  <div key={i} className={`group-avatar ${i < corridor.seats ? 'filled' : ''} ${i === corridor.seats ? 'next' : ''}`}>
                    {i < corridor.seats ? <Users size={18} /> : (i === corridor.seats ? '+' : '')}
                  </div>
                ))}
              </div>

              <p className="group-info">
                Min group: <strong>{minGroup} riders</strong> • {corridor.seats}/{corridor.max} seats filled
              </p>
            </div>
          )}

          {/* Fare Negotiation */}
          {rideState !== 'riding' && corridor && !groupFull && (
            <div className="card fare-card">
              <div className="fare-header">
                <h3>Fare Proposal</h3>
                <span className="fare-amount">₹{fare}</span>
              </div>

              <input
                type="range"
                min={floorPrice}
                max={ceilingPrice}
                value={fare}
                onChange={(e) => setFare(Number(e.target.value))}
                className="fare-slider"
              />

              <div className="fare-labels">
                <span>Floor: ₹{floorPrice}</span>
                <span>Ceiling: ₹{ceilingPrice}</span>
              </div>

              <div className="fare-info">
                <Info size={14} />
                <p>Majority of the group must accept the fare. Floor is auto-calculated from fuel cost + vehicle wear.</p>
              </div>
            </div>
          )}

          {/* Commuter Passes Section */}
          {rideState !== 'riding' && (
            <div style={{ marginBottom: '1.5rem' }}>
              <button 
                className="subscription-toggle" 
                onClick={() => setShowPasses(!showPasses)}
                style={{ width: '100%' }}
              >
                {showPasses ? 'Hide Commuter Passes' : '🎟️ View Active Commuter Passes'}
              </button>
              {showPasses && <SubscriptionCard />}
            </div>
          )}

          {/* Rush Booking Option */}
          {rideState === 'browsing' && !groupFull && (
            <div style={{ marginBottom: '1.5rem' }}>
              <RushBooking />
            </div>
          )}

          {/* Main Action Button */}
          {rideState === 'browsing' && !groupFull && (
            <button className="btn btn-primary main-action-btn" onClick={handleJoinGroup}>
              Request to Join Group
            </button>
          )}

          {rideState === 'booked' && (
            <div className="booked-banner">
              <div className="booked-spinner" />
              <span>Confirming with your Saarthi...</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;

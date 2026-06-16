import React, { useState, useEffect } from 'react';
import { Navigation, AlertTriangle, Phone, Share2, ShieldAlert, Mic, Activity } from 'lucide-react';
import './LiveTracker.css';

const LiveTracker = ({ rideActive }) => {
  const [progress, setProgress] = useState(0);
  const [deviation, setDeviation] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speeding, setSpeeding] = useState(false);

  useEffect(() => {
    if (!rideActive) return;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(interval); return 100; }
        return prev + 2;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [rideActive]);

  // Simulate a route deviation warning at 40% progress
  useEffect(() => {
    if (progress === 40) {
      setDeviation(true);
      setTimeout(() => setDeviation(false), 5000);
    }
    // Simulate speeding alert at 70% progress
    if (progress === 70) {
      setSpeeding(true);
      setTimeout(() => setSpeeding(false), 4000);
    }
  }, [progress]);

  const handleSOS = () => {
    setSosTriggered(true);
    setTimeout(() => setSosTriggered(false), 4000);
  };

  if (!rideActive) return null;

  return (
    <div className="tracker-card">
      <div className="tracker-header">
        <Navigation size={18} className="tracker-nav-icon" />
        <h3>Live Tracking</h3>
        <span className="tracker-live-dot" />
      </div>

      {/* Route progress bar */}
      <div className="tracker-route">
        <div className="tracker-route-labels">
          <span>Pickup</span>
          <span>Drop-off</span>
        </div>
        <div className="tracker-progress-bg">
          <div className="tracker-progress-fill" style={{ width: `${progress}%` }} />
          <div className="tracker-vehicle" style={{ left: `${Math.min(progress, 96)}%` }}>
            🛺
          </div>
        </div>
        <p className="tracker-eta">
          {progress >= 100 ? 'Arrived!' : `ETA: ${Math.max(1, Math.ceil((100 - progress) / 10))} min`}
        </p>
      </div>

      {/* Route Deviation Warning */}
      {deviation && (
        <div className="tracker-deviation">
          <AlertTriangle size={18} />
          <div>
            <strong>Route Deviation Detected</strong>
            <p>Vehicle left planned route. Emergency contacts notified.</p>
          </div>
        </div>
      )}

      {/* Speeding Alert */}
      {speeding && (
        <div className="tracker-deviation" style={{ borderColor: '#FF9800', background: '#FFF3E0', color: '#E65100' }}>
          <Activity size={18} />
          <div>
            <strong>Speed Monitoring Alert</strong>
            <p>Vehicle is exceeding speed limits. Saarthi has been warned.</p>
          </div>
        </div>
      )}

      {/* SOS Triggered */}
      {sosTriggered && (
        <div className="tracker-sos-alert">
          <ShieldAlert size={20} />
          <div>
            <strong>SOS Activated</strong>
            <p>Local police, emergency contact, and platform team alerted.</p>
          </div>
        </div>
      )}

      {/* Ride Recording Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: '#F5F5F5', borderRadius: '8px', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Mic size={16} color={isRecording ? '#D32F2F' : 'var(--text-light)'} />
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: isRecording ? '#D32F2F' : 'var(--text)' }}>
            {isRecording ? 'Encrypted Recording Active' : 'Start Ride Recording'}
          </span>
        </div>
        <button
          className={`toggle-switch ${isRecording ? 'on' : ''}`}
          style={{ background: isRecording ? '#D32F2F' : '#ccc' }}
          onClick={() => setIsRecording(!isRecording)}
        >
          <span className="toggle-knob" />
        </button>
      </div>

      {/* Action buttons */}
      <div className="tracker-actions">
        <button className="tracker-action-btn" onClick={() => alert('Sharing live location with emergency contacts...')}>
          <Share2 size={16} />
          <span>Share Trip</span>
        </button>
        <button className="tracker-action-btn" onClick={() => alert('Calling Saarthi...')}>
          <Phone size={16} />
          <span>Call Saarthi</span>
        </button>
        <button className="tracker-action-btn sos" onClick={handleSOS}>
          <ShieldAlert size={16} />
          <span>SOS</span>
        </button>
      </div>
    </div>
  );
};

export default LiveTracker;

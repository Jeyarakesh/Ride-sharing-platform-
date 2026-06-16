import React, { useState, useEffect } from 'react';
import { Clock, Bell, UserPlus, Check } from 'lucide-react';
import './WaitlistPanel.css';

const WaitlistPanel = ({ groupFull }) => {
  const [joined, setJoined] = useState(false);
  const [position, setPosition] = useState(null);
  const [seatAvailable, setSeatAvailable] = useState(false);

  const handleJoin = () => {
    const pos = Math.floor(Math.random() * 3) + 1;
    setPosition(pos);
    setJoined(true);
  };

  useEffect(() => {
    if (!joined) return;
    // Simulate a seat opening up after a delay
    const timer = setTimeout(() => {
      setSeatAvailable(true);
    }, 6000 + Math.random() * 6000);
    return () => clearTimeout(timer);
  }, [joined]);

  if (!groupFull) return null;

  if (seatAvailable) {
    return (
      <div className="waitlist-card waitlist-available">
        <div className="waitlist-icon-circle available">
          <UserPlus size={22} />
        </div>
        <h3>A Seat Opened Up!</h3>
        <p>Someone cancelled. You have 60 seconds to claim your spot.</p>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}
          onClick={() => { setSeatAvailable(false); setJoined(false); }}>
          Claim My Seat
        </button>
      </div>
    );
  }

  if (joined) {
    return (
      <div className="waitlist-card waitlist-joined">
        <div className="waitlist-icon-circle joined">
          <Clock size={22} />
        </div>
        <h3>You're on the Waitlist</h3>
        <p>Position <strong>#{position}</strong> — we'll notify you instantly when a seat opens.</p>
        <div className="waitlist-status-bar">
          <div className="waitlist-dot active" />
          <div className="waitlist-line" />
          <div className="waitlist-dot" />
          <div className="waitlist-line" />
          <div className="waitlist-dot" />
        </div>
        <div className="waitlist-labels">
          <span>Joined</span>
          <span>Waiting</span>
          <span>Seat Opens</span>
        </div>
      </div>
    );
  }

  return (
    <div className="waitlist-card">
      <div className="waitlist-header">
        <Bell size={20} color="var(--secondary)" />
        <h3>Group is Full</h3>
      </div>
      <p className="waitlist-desc">
        This group has reached capacity. Join the waitlist and we'll ping you the moment a seat opens (Fill-My-Seat).
      </p>
      <button className="btn waitlist-join-btn" onClick={handleJoin}>
        <Bell size={16} />
        Join Waitlist
      </button>
    </div>
  );
};

export default WaitlistPanel;

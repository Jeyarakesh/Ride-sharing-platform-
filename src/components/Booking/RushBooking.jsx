import React, { useState, useEffect, useRef } from 'react';
import { Zap, Users, Timer } from 'lucide-react';
import './RushBooking.css';

const RushBooking = ({ onComplete }) => {
  const [state, setState] = useState('idle'); // idle | searching | confirmed | expired
  const [countdown, setCountdown] = useState(120);
  const [ridersFound, setRidersFound] = useState(0);
  const timerRef = useRef(null);

  const startRush = () => {
    setState('searching');
    setCountdown(120);
    setRidersFound(1); // You are rider #1
  };

  useEffect(() => {
    if (state !== 'searching') return;

    timerRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setState('expired');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate riders joining at random intervals
    const rider2 = setTimeout(() => setRidersFound(2), 3000 + Math.random() * 5000);
    const rider3 = setTimeout(() => {
      setRidersFound(3);
      clearInterval(timerRef.current);
      setState('confirmed');
    }, 8000 + Math.random() * 8000);

    return () => {
      clearInterval(timerRef.current);
      clearTimeout(rider2);
      clearTimeout(rider3);
    };
  }, [state]);

  const formatTime = (s) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = ((120 - countdown) / 120) * 100;

  if (state === 'confirmed') {
    return (
      <div className="rush-card rush-confirmed">
        <div className="rush-confirmed-icon">
          <Zap size={28} />
        </div>
        <h3>Ride Confirmed!</h3>
        <p>{ridersFound} riders joined. Your Saarthi is on the way.</p>
        <div className="rush-riders-row">
          {[...Array(ridersFound)].map((_, i) => (
            <div key={i} className="rush-rider-avatar confirmed">
              <Users size={16} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (state === 'expired') {
    return (
      <div className="rush-card rush-expired">
        <h3>Rush Expired</h3>
        <p>Only {ridersFound} of 3 riders joined. Try again or join a scheduled group.</p>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => { setState('idle'); setRidersFound(0); }}>
          Try Again
        </button>
      </div>
    );
  }

  if (state === 'searching') {
    return (
      <div className="rush-card rush-active">
        <div className="rush-header">
          <div className="rush-pulse" />
          <h3>Rush Booking Live</h3>
        </div>

        <div className="rush-timer-ring">
          <svg viewBox="0 0 100 100" className="rush-svg">
            <circle cx="50" cy="50" r="42" className="rush-ring-bg" />
            <circle cx="50" cy="50" r="42" className="rush-ring-fg"
              style={{ strokeDashoffset: 264 - (264 * progress / 100) }} />
          </svg>
          <div className="rush-timer-text">
            <Timer size={16} />
            <span>{formatTime(countdown)}</span>
          </div>
        </div>

        <div className="rush-riders-row">
          {[...Array(3)].map((_, i) => (
            <div key={i} className={`rush-rider-avatar ${i < ridersFound ? 'filled' : ''}`}>
              {i < ridersFound ? <Users size={16} /> : <span>?</span>}
            </div>
          ))}
        </div>
        <p className="rush-status">{ridersFound}/3 riders • {3 - ridersFound} more needed</p>
      </div>
    );
  }

  return (
    <div className="rush-card">
      <div className="rush-header">
        <Zap size={20} color="#FF6D00" />
        <h3>Rush Group Booking</h3>
      </div>
      <p className="rush-desc">
        Can't wait? Start a rush — if 3+ riders confirm within 2 minutes, ride starts instantly.
      </p>
      <button className="btn rush-trigger-btn" onClick={startRush}>
        <Zap size={18} />
        Start Rush Booking
      </button>
    </div>
  );
};

export default RushBooking;

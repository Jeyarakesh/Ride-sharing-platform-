import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Shield, Users, Clock } from 'lucide-react';

const Home = () => {
  return (
    <div className="container animate-fade-in">
      <header style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Saarthi</h1>
        <p>Community-powered group rides for India.</p>
      </header>

      <div style={{ position: 'relative', height: '200px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          <Car size={64} opacity={0.2} style={{ position: 'absolute' }} />
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <h2 style={{ color: 'white' }}>Move Together, Save More</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Share autos & buses on fixed corridors.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'rgba(0, 77, 64, 0.1)', padding: '0.75rem', borderRadius: '50%', color: 'var(--primary)' }}>
            <Users size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem' }}>Group Booking</h3>
            <p style={{ fontSize: '0.9rem' }}>Real-time coordination for shared corridors.</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'rgba(26, 115, 232, 0.1)', padding: '0.75rem', borderRadius: '50%', color: 'var(--secondary)' }}>
            <Shield size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem' }}>Verified Community</h3>
            <p style={{ fontSize: '0.9rem' }}>ID verification for students & professionals.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Link to="/onboarding" className="btn btn-primary">
          Get Started
        </Link>
        <p style={{ textAlign: 'center', fontSize: '0.875rem' }}>
          Already have an account? <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>Log in</span>
        </p>
      </div>

      <footer style={{ marginTop: '3rem', textAlign: 'center', borderTop: '1px solid var(--border)', padding: '1.5rem 0' }}>
        <p style={{ fontSize: '0.8rem' }}>Saarthi - Treating drivers with dignity.</p>
      </footer>
    </div>
  );
};

export default Home;

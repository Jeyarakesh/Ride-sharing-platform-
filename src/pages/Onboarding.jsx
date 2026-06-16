import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, Car } from 'lucide-react';

const Onboarding = () => {
  const navigate = useNavigate();

  const handleSelection = (role) => {
    navigate(`/verify/${role}`);
  };

  return (
    <div className="container animate-fade-in">
      <header style={{ padding: '2rem 0' }}>
        <h2>Welcome to Saarthi</h2>
        <p>Tell us who you are to get started.</p>
      </header>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <button onClick={() => handleSelection('student')} className="card" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', background: 'white' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '1rem', background: '#E3F2FD', borderRadius: '12px', color: '#1E88E5' }}>
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>I'm a Student</h3>
              <p style={{ fontSize: '0.9rem' }}>Evening commutes, verified college groups.</p>
            </div>
          </div>
        </button>

        <button onClick={() => handleSelection('professional')} className="card" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', background: 'white' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '1rem', background: '#E8F5E9', borderRadius: '12px', color: '#43A047' }}>
              <Briefcase size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>I'm a Professional</h3>
              <p style={{ fontSize: '0.9rem' }}>Morning office runs, reliable subscriptions.</p>
            </div>
          </div>
        </button>

        <button onClick={() => handleSelection('saarthi')} className="card" style={{ width: '100%', textAlign: 'left', cursor: 'pointer', background: 'white', border: '2px solid var(--accent)' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '1rem', background: '#FFF8E1', borderRadius: '12px', color: '#FBC02D' }}>
              <Car size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>I'm a Saarthi (Driver)</h3>
              <p style={{ fontSize: '0.9rem' }}>Be a micro-entrepreneur. No commissions.</p>
            </div>
          </div>
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ width: '100%' }}>
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Onboarding;

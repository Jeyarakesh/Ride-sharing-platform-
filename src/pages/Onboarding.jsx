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
        <button 
          onClick={() => handleSelection('student')} 
          className="card onboarding-card" 
          style={{ 
            width: '100%', 
            textAlign: 'left', 
            cursor: 'pointer', 
            border: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'var(--surface)',
            color: 'var(--text)',
            padding: '1.5rem',
            display: 'block'
          }}
        >
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div style={{ padding: '0.85rem', background: 'rgba(30, 136, 229, 0.15)', borderRadius: '12px', color: '#64B5F6' }}>
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem', color: 'var(--text)' }}>I'm a Student</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Evening commutes, verified college groups.</p>
            </div>
          </div>
        </button>

        <button 
          onClick={() => handleSelection('professional')} 
          className="card onboarding-card" 
          style={{ 
            width: '100%', 
            textAlign: 'left', 
            cursor: 'pointer', 
            border: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'var(--surface)',
            color: 'var(--text)',
            padding: '1.5rem',
            display: 'block'
          }}
        >
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div style={{ padding: '0.85rem', background: 'rgba(67, 160, 71, 0.15)', borderRadius: '12px', color: '#81C784' }}>
              <Briefcase size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem', color: 'var(--text)' }}>I'm a Professional</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Morning office runs, reliable subscriptions.</p>
            </div>
          </div>
        </button>

        <button 
          onClick={() => handleSelection('saarthi')} 
          className="card onboarding-card" 
          style={{ 
            width: '100%', 
            textAlign: 'left', 
            cursor: 'pointer', 
            border: '2px solid var(--primary)', 
            background: 'rgba(0, 245, 212, 0.03)',
            color: 'var(--text)',
            padding: '1.5rem',
            display: 'block'
          }}
        >
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <div style={{ padding: '0.85rem', background: 'rgba(251, 192, 45, 0.15)', borderRadius: '12px', color: '#FFF176' }}>
              <Car size={32} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.25rem', color: 'var(--text)' }}>I'm a Saarthi (Driver)</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Be a micro-entrepreneur. No commissions.</p>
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

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, CheckCircle, ChevronRight, Upload, AlertCircle } from 'lucide-react';

const VerifyProfessional = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [badgePhoto, setBadgePhoto] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const simulateBadgeUpload = () => {
    setBadgePhoto('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=300');
  };

  const handleSubmit = async () => {
    setError('');
    if (!name) return setError('Full Name is required');
    if (!email) return setError('Work Email is required');
    if (!company) return setError('Company Name is required');
    if (!badgePhoto) return setError('Please upload a photo of your employee badge');

    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          role: 'professional'
        })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setStep(2);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the server');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
      <header style={{ padding: '2rem 0' }}>
        <h2 style={{ color: 'var(--primary)', fontWeight: '700' }}>Professional Verification</h2>
        <p>Phase 1: Workplace verification for secure corporate commutes.</p>
      </header>

      {error && (
        <div style={{ background: 'rgba(255, 42, 95, 0.1)', border: '1px solid #FF2A5F', borderRadius: '12px', padding: '1rem', color: '#FF2A5F', display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
          <AlertCircle size={20} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{error}</span>
        </div>
      )}

      {step === 1 ? (
        <div className="card">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="input-group">
            <label className="input-label">Company Name</label>
            <input type="text" placeholder="e.g. Infosys, TCS, Wipro" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>

          <div className="input-group">
            <label className="input-label">Work Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-light)' }} />
              <input type="email" placeholder="name@company.com" style={{ paddingLeft: '40px' }} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--text-light)' }}>
              We'll send a verification link to your work email.
            </p>
          </div>

          <div className="input-group" style={{ marginBottom: '2rem' }}>
            <label className="input-label">Upload Corporate ID Badge</label>
            {badgePhoto ? (
              <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--primary)', background: 'rgba(0,0,0,0.3)' }}>
                <img src={badgePhoto} alt="Badge Preview" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                <button 
                  onClick={() => setBadgePhoto('')}
                  style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  ×
                </button>
              </div>
            ) : (
              <div 
                onClick={simulateBadgeUpload}
                style={{ border: '2px dashed var(--border)', borderRadius: '12px', padding: '1.5rem 1rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', transition: 'all 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <Upload size={28} style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }} />
                <p style={{ fontWeight: '500', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Upload Badge Image</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Upload corporate access card or ID</p>
              </div>
            )}
          </div>

          <button onClick={handleSubmit} disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%' }}>
            {isSubmitting ? 'Sending...' : <><ChevronRight size={18} /> Send Verification Link</>}
          </button>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ display: 'inline-flex', padding: '1.25rem', borderRadius: '50%', background: 'rgba(0, 245, 212, 0.1)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
            <CheckCircle size={48} />
          </div>
          <h3>Check your Email!</h3>
          <p style={{ margin: '0.5rem 0 2rem', color: 'var(--text-light)' }}>
            We've sent a link to your work email. Please verify to unlock professional-only shared rides.
          </p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ width: '100%' }}>
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default VerifyProfessional;

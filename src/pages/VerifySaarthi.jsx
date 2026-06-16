import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Camera, CheckCircle, ChevronRight, AlertCircle } from 'lucide-react';

const VerifySaarthi = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const docStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    background: '#F1F3F4',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '0.75rem'
  };

  const handleSubmit = async () => {
    if (!name) return alert('Name is required');
    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_API_URL + '/auth/register' || 'http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          role: 'saarthi'
        })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setStep(2);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to connect to server');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container animate-fade-in">
      <header style={{ padding: '2rem 0' }}>
        <h2 style={{ color: 'var(--primary)' }}>Saarthi Onboarding</h2>
        <p>Start your journey as a micro-entrepreneur.</p>
      </header>

      {step === 1 ? (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Personal Details</h3>
            <div className="input-group" style={{ marginBottom: '1rem' }}>
              <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>
            <div className="input-group" style={{ marginBottom: '1.5rem' }}>
              <input type="email" placeholder="Email Address (Optional)" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            </div>

            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Required Documents</h3>
            
            <div style={docStyle}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <FileText size={20} color="var(--primary)" />
                <span>Driving License</span>
              </div>
              <Camera size={18} color="var(--text-light)" />
            </div>

            <div style={docStyle}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <FileText size={20} color="var(--primary)" />
                <span>Vehicle RC (Aadhar)</span>
              </div>
              <Camera size={18} color="var(--text-light)" />
            </div>

            <div style={docStyle}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <FileText size={20} color="var(--primary)" />
                <span>Fitness Certificate</span>
              </div>
              <Camera size={18} color="var(--text-light)" />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', background: '#FFF9C4', padding: '0.75rem', borderRadius: '8px', marginTop: '1rem' }}>
              <AlertCircle size={20} color="#FBC02D" />
              <p style={{ fontSize: '0.8rem', color: '#827717' }}>Physical verification will follow digital document submission.</p>
            </div>
          </div>

          <button onClick={handleSubmit} disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%' }}>
            {isSubmitting ? 'Submitting...' : <><ChevronRight size={18} /> Submit Documents</>}
          </button>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Documents Received!</h3>
          <p style={{ margin: '1rem 0' }}>We will contact you for vehicle fitness inspection within 24 hours.</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ width: '100%' }}>
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default VerifySaarthi;

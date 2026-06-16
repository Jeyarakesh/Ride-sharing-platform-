import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, CheckCircle, ChevronRight } from 'lucide-react';

const VerifyProfessional = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('Hinjewadi IT Park');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email || !name) return alert('Name and Email are required');
    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_API_URL + '/auth/register' || 'http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          role: 'professional',
          metaData: { industry }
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
        <h2>Professional Verification</h2>
        <p>Phase 1: Workplace verification.</p>
      </header>

      {step === 1 ? (
        <div className="card">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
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
          
          <div className="input-group">
            <label className="input-label">Industry / Cluster</label>
            <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option>Hinjewadi IT Park</option>
              <option>Whitefield</option>
              <option>Cyber City</option>
              <option>Magarpatta</option>
            </select>
          </div>

          <button onClick={handleSubmit} disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {isSubmitting ? 'Sending...' : <><ChevronRight size={18} /> Send Verification Link</>}
          </button>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Check your Email!</h3>
          <p style={{ margin: '1rem 0' }}>We've sent a link to your work email. Please verify to unlock professional-only rides.</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ width: '100%' }}>
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default VerifyProfessional;

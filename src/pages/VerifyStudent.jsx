import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ChevronRight, CheckCircle } from 'lucide-react';

const VerifyStudent = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name) return alert('Name is required');
    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_API_URL + '/auth/register' || 'http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          role: 'student',
          metaData: { college }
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
        <h2>Student Verification</h2>
        <p>Phase 1: Getting you verified.</p>
      </header>

      {step === 1 ? (
        <div className="card">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">College / University Name</label>
            <input type="text" placeholder="e.g. IIT Madras, COEP" value={college} onChange={(e) => setCollege(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Upload College ID (Front)</label>
            <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-md)', padding: '2rem', textAlign: 'center', cursor: 'pointer' }}>
              <Upload style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.8rem' }}>Tap to upload or take a photo</p>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {isSubmitting ? 'Submitting...' : <><ChevronRight size={18} /> Submit for Review</>}
          </button>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Application Submitted!</h3>
          <p style={{ margin: '1rem 0' }}>Our team is reviewing your documents. You can browse corridors in the meantime.</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ width: '100%' }}>
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default VerifyStudent;

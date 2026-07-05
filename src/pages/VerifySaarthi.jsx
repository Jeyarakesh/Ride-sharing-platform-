import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Camera, CheckCircle, ChevronRight, AlertCircle, ShieldAlert, Check, Upload, HelpCircle, Car } from 'lucide-react';

const VerifySaarthi = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Saarthi Document details
  const [dlNumber, setDlNumber] = useState('');
  const [dlPhoto, setDlPhoto] = useState('');
  const [vehicleType, setVehicleType] = useState('auto'); // auto | minibus
  const [vehiclePhoto, setVehiclePhoto] = useState('');
  const [hasPreviousCharges, setHasPreviousCharges] = useState(null); // null | 'yes' | 'no'
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Handle mock photo upload
  const simulateDlUpload = () => {
    setDlPhoto('https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&q=80&w=300');
  };

  const simulateVehicleUpload = () => {
    if (vehicleType === 'auto') {
      setVehiclePhoto('https://images.unsplash.com/photo-1566008889986-7a840e53a272?auto=format&fit=crop&q=80&w=400');
    } else {
      setVehiclePhoto('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400');
    }
  };

  const handleNextStep = () => {
    setFormError('');
    if (step === 1) {
      if (!name) return setFormError('Full Name is required');
      if (!phone) return setFormError('Mobile Number is required');
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    setFormError('');
    
    // Front-end validations
    if (!dlNumber) return setFormError('Driving License Number is required');
    if (!dlPhoto) return setFormError('Please upload a photo of your Driving License');
    if (!vehiclePhoto) return setFormError('Please upload a photo of your vehicle');
    if (hasPreviousCharges === null) return setFormError('Please declare your traffic records status');
    if (hasPreviousCharges === 'yes') {
      return setFormError('Registration Blocked: Saarthis must have a clean record with no previous vehicle charges.');
    }
    if (!agreedToTerms) return setFormError('You must declare and sign the agreement to proceed.');

    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          role: 'saarthi',
          drivingLicenseNumber: dlNumber,
          drivingLicensePhoto: dlPhoto,
          vehicleType,
          vehiclePhoto,
          hasPreviousCharges: false
        })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setStep(3);
      } else {
        setFormError(data.error || 'Server error occurred');
      }
    } catch (err) {
      console.error(err);
      setFormError('Failed to connect to the server');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
      <header style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary)', fontWeight: '700' }}>Saarthi Onboarding</h2>
        <p>Register as a driver partner and keep 100% of your earnings.</p>
        
        {/* Step Indicator */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
          <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: step >= 1 ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }} />
          <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: step >= 2 ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }} />
          <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: step >= 3 ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }} />
        </div>
      </header>

      {formError && (
        <div style={{ background: 'rgba(255, 42, 95, 0.1)', border: '1px solid #FF2A5F', borderRadius: '12px', padding: '1rem', color: '#FF2A5F', display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
          <AlertCircle size={20} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{formError}</span>
        </div>
      )}

      {step === 1 ? (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)' }}>Personal Details</h3>
            
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="input-group">
              <label className="input-label">Mobile Number</label>
              <input type="tel" placeholder="Enter your 10-digit number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Email Address (Optional)</label>
              <input type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <button onClick={handleNextStep} className="btn btn-primary" style={{ width: '100%' }}>
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      ) : step === 2 ? (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          
          {/* Section 1: Driving License */}
          <div className="card">
            <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)' }}>Driving Credentials</h3>
            
            <div className="input-group">
              <label className="input-label">Driving License Number</label>
              <input type="text" placeholder="e.g. DL-1420230000000" value={dlNumber} onChange={(e) => setDlNumber(e.target.value)} />
            </div>

            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Upload Driving License Front</label>
              {dlPhoto ? (
                <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--primary)', background: 'rgba(0,0,0,0.3)' }}>
                  <img src={dlPhoto} alt="DL License Preview" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                  <button 
                    onClick={() => setDlPhoto('')}
                    style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div 
                  onClick={simulateDlUpload}
                  style={{ border: '2px dashed var(--border)', borderRadius: '12px', padding: '2rem 1rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', transition: 'all 0.3s' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <Upload size={32} style={{ color: 'var(--text-light)', marginBottom: '0.75rem' }} />
                  <p style={{ fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Upload or Snap Photo</p>
                  <p style={{ fontSize: '0.75rem' }}>Click here to select license document</p>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Vehicle details */}
          <div className="card">
            <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)' }}>Vehicle Details</h3>
            
            <div className="input-group">
              <label className="input-label">Vehicle Type</label>
              <select value={vehicleType} onChange={(e) => { setVehicleType(e.target.value); setVehiclePhoto(''); }}>
                <option value="auto">Auto-Rickshaw (3 Seats)</option>
                <option value="minibus">Mini Bus / Traveler (6 Seats)</option>
              </select>
            </div>

            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Upload Photo of the {vehicleType === 'auto' ? 'Auto' : 'Mini Bus'}</label>
              {vehiclePhoto ? (
                <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--primary)', background: 'rgba(0,0,0,0.3)' }}>
                  <img src={vehiclePhoto} alt="Vehicle Preview" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                  <button 
                    onClick={() => setVehiclePhoto('')}
                    style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div 
                  onClick={simulateVehicleUpload}
                  style={{ border: '2px dashed var(--border)', borderRadius: '12px', padding: '2rem 1rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', transition: 'all 0.3s' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <Camera size={32} style={{ color: 'var(--text-light)', marginBottom: '0.75rem' }} />
                  <p style={{ fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Upload Vehicle Photo</p>
                  <p style={{ fontSize: '0.75rem' }}>Click here to upload clear photo of {vehicleType === 'auto' ? 'Auto' : 'Mini Bus'}</p>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Clean Driving Record Verification */}
          <div className="card">
            <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)' }}>Background Check</h3>
            
            <div className="input-group">
              <label className="input-label" style={{ marginBottom: '0.75rem', textTransform: 'none', letterSpacing: 0, fontSize: '0.95rem', fontWeight: '500' }}>
                Do you have any previous vehicle charges, active traffic challans, or criminal records?
              </label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setHasPreviousCharges('yes')}
                  style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid ' + (hasPreviousCharges === 'yes' ? '#FF2A5F' : 'var(--border)'), background: hasPreviousCharges === 'yes' ? 'rgba(255, 42, 95, 0.1)' : 'rgba(0,0,0,0.2)', color: hasPreviousCharges === 'yes' ? '#FF2A5F' : 'var(--text)', cursor: 'pointer', fontWeight: '600', transition: 'var(--transition)' }}
                >
                  Yes, I do
                </button>
                <button
                  type="button"
                  onClick={() => setHasPreviousCharges('no')}
                  style={{ flex: 1, padding: '1rem', borderRadius: '12px', border: '1px solid ' + (hasPreviousCharges === 'no' ? 'var(--primary)' : 'var(--border)'), background: hasPreviousCharges === 'no' ? 'rgba(0, 245, 212, 0.1)' : 'rgba(0,0,0,0.2)', color: hasPreviousCharges === 'no' ? 'var(--primary)' : 'var(--text)', cursor: 'pointer', fontWeight: '600', transition: 'var(--transition)' }}
                >
                  No, clean record
                </button>
              </div>
            </div>

            {hasPreviousCharges === 'yes' && (
              <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,42,95,0.08)', border: '1px solid rgba(255,42,95,0.2)', color: '#FF2A5F', display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.85rem' }}>
                  <strong>Safety Block</strong>: We maintain a 100% clean-safety environment for corporate and college commuters. Active/previous charges disqualify applicants.
                </div>
              </div>
            )}

            {hasPreviousCharges === 'no' && (
              <div style={{ margin: '1rem 0' }}>
                <label style={{ display: 'flex', gap: '0.75rem', cursor: 'pointer', alignItems: 'flex-start' }}>
                  <input 
                    type="checkbox" 
                    checked={agreedToTerms} 
                    onChange={(e) => setAgreedToTerms(e.target.checked)} 
                    style={{ marginTop: '4px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', lineHeight: '1.4' }}>
                    I solemnly declare that my vehicle has no outstanding charges, active challans, or legal disputes, and the driving license provided is valid.
                  </span>
                </label>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button onClick={() => setStep(1)} className="btn btn-outline" style={{ flex: 1 }}>
              Back
            </button>
            <button 
              onClick={handleSubmit} 
              disabled={isSubmitting || hasPreviousCharges === 'yes'} 
              className="btn btn-primary" 
              style={{ flex: 2, background: hasPreviousCharges === 'yes' ? 'rgba(255,255,255,0.05)' : 'var(--text)', color: hasPreviousCharges === 'yes' ? 'rgba(255,255,255,0.2)' : 'var(--bg)' }}
            >
              {isSubmitting ? 'Registering...' : 'Submit Documents'}
            </button>
          </div>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ display: 'inline-flex', padding: '1.25rem', borderRadius: '50%', background: 'rgba(0, 245, 212, 0.1)', color: 'var(--primary)', marginBottom: '1.5rem', boxShadow: '0 0 25px rgba(0, 245, 212, 0.15)' }}>
            <CheckCircle size={48} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Onboarding Complete!</h3>
          <p style={{ margin: '0.5rem 0 1.5rem', color: 'var(--text-light)' }}>
            Your credentials have been submitted and auto-verified with clean-challan registry database.
          </p>
          <div style={{ background: 'rgba(0, 245, 212, 0.03)', border: '1px solid rgba(0, 245, 212, 0.15)', borderRadius: '12px', padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center', textAlign: 'left' }}>
            <Car size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
              Your partner ID has been activated. You are assigned to the <strong>Wakad - Hinjewadi</strong> pilot corridor.
            </span>
          </div>
          <button onClick={() => navigate('/saarthi-dashboard')} className="btn btn-primary" style={{ width: '100%' }}>
            Go to Saarthi Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default VerifySaarthi;

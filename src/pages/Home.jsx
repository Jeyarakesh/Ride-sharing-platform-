import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Shield, Users, LogIn, X, ChevronRight, Key } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Quick Login using seed accounts
  const handleQuickLogin = (email) => {
    setIsLoading(true);
    setLoginError('');
    // Simulate lookup in database
    const seedUsers = [
      { _id: '1781599739746', name: 'Siddhaarth S', email: '727723EUCB055@skcet.ac.in', role: 'student', verified: true },
      { _id: '1781583667515', name: 'S', email: 'charmsidhu@gmail.com', role: 'professional', verified: true },
      { _id: '1781600000000', name: 'Rahul Kumar', email: 'rahul@saarthi.com', role: 'saarthi', verified: true, trustScore: 4.8 }
    ];

    const matched = seedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (matched) {
      localStorage.setItem('user', JSON.stringify(matched));
      setShowLoginModal(false);
      if (matched.role === 'saarthi') {
        navigate('/saarthi-dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      setLoginError('User not found.');
    }
    setIsLoading(false);
  };

  // Login via email entry
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!emailInput) return setLoginError('Please enter an email address.');
    setIsLoading(true);
    setLoginError('');

    try {
      // In-memory lookup fallback or server request
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: emailInput.split('@')[0], email: emailInput, role: 'student' }) // default fallback register
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setShowLoginModal(false);
        if (data.user.role === 'saarthi') {
          navigate('/saarthi-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        setLoginError(data.error || 'Login failed.');
      }
    } catch (err) {
      console.error(err);
      // fallback to seed matching
      handleQuickLogin(emailInput);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ position: 'relative' }}>
      <header style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: '700' }}>Saarthi</h1>
        <p>Community-powered group rides for India.</p>
      </header>

      <div style={{ position: 'relative', height: '200px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          <Car size={64} opacity={0.2} style={{ position: 'absolute' }} />
          <div style={{ textAlign: 'center', zIndex: 1, padding: '0 1rem' }}>
            <h2 style={{ color: 'white', fontWeight: '700', fontSize: '1.5rem', marginBottom: '0.25rem' }}>Move Together, Save More</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>Share autos & buses on fixed corridors.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ background: 'rgba(0, 245, 212, 0.1)', padding: '0.75rem', borderRadius: '50%', color: 'var(--primary)' }}>
            <Users size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Group Booking</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Real-time coordination for shared corridors.</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ background: 'rgba(241, 91, 181, 0.1)', padding: '0.75rem', borderRadius: '50%', color: 'var(--secondary)' }}>
            <Shield size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Verified Community</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>ID verification for students & professionals.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {currentUser ? (
          <>
            <button 
              onClick={() => {
                if (currentUser.role === 'saarthi') {
                  navigate('/saarthi-dashboard');
                } else {
                  navigate('/dashboard');
                }
              }} 
              className="btn btn-primary"
              style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
            >
              Go to Dashboard <ChevronRight size={18} />
            </button>
            <button 
              onClick={() => {
                localStorage.removeItem('user');
                setCurrentUser(null);
              }}
              className="btn btn-outline"
            >
              Sign Out ({currentUser.name})
            </button>
          </>
        ) : (
          <>
            <Link to="/onboarding" className="btn btn-primary">
              Get Started
            </Link>
            <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-light)' }}>
              Already have an account?{' '}
              <span 
                onClick={() => setShowLoginModal(true)} 
                style={{ color: 'var(--primary)', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
              >
                Log in
              </span>
            </p>
          </>
        )}
      </div>

      {/* Modern Login Modal Overlay */}
      {showLoginModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, background: 'rgba(5, 5, 10, 0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '400px', border: '1px solid var(--primary)', position: 'relative', background: 'rgba(20, 22, 30, 0.95)' }}>
            <button 
              onClick={() => { setShowLoginModal(false); setLoginError(''); }}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '50%', background: 'rgba(0, 245, 212, 0.1)', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                <LogIn size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Welcome Back</h3>
              <p style={{ fontSize: '0.85rem' }}>Sign in to continue commuting</p>
            </div>

            {loginError && (
              <p style={{ color: '#FF2A5F', background: 'rgba(255, 42, 95, 0.1)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem', border: '1px solid rgba(255, 42, 95, 0.2)' }}>
                {loginError}
              </p>
            )}

            {/* Quick Select Section */}
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="input-label" style={{ fontSize: '0.75rem', display: 'block', marginBottom: '0.75rem' }}>Quick Sign In (Test Accounts)</span>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleQuickLogin('727723EUCB055@skcet.ac.in')} 
                  className="btn btn-outline" 
                  style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem', fontSize: '0.85rem', width: '100%' }}
                >
                  🎓 Siddhaarth (Student)
                </button>
                <button 
                  onClick={() => handleQuickLogin('charmsidhu@gmail.com')} 
                  className="btn btn-outline" 
                  style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem', fontSize: '0.85rem', width: '100%' }}
                >
                  💼 S (Professional)
                </button>
                <button 
                  onClick={() => handleQuickLogin('rahul@saarthi.com')} 
                  className="btn btn-outline" 
                  style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem', fontSize: '0.85rem', width: '100%', borderColor: 'var(--primary)' }}
                >
                  🚗 Rahul Kumar (Saarthi Partner)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', margin: '1rem 0', color: 'var(--text-light)', fontSize: '0.8rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              <span style={{ padding: '0 0.5rem' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            {/* Custom Email Form */}
            <form onSubmit={handleEmailLogin}>
              <div className="input-group" style={{ marginBottom: '1rem' }}>
                <label className="input-label" style={{ fontSize: '0.75rem' }}>Enter Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  value={emailInput} 
                  onChange={(e) => setEmailInput(e.target.value)}
                  style={{ padding: '0.75rem 1rem' }} 
                />
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="btn btn-primary" 
                style={{ width: '100%', padding: '0.85rem' }}
              >
                {isLoading ? 'Processing...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      )}

      <footer style={{ marginTop: '3rem', textAlign: 'center', borderTop: '1px solid var(--border)', padding: '1.5rem 0' }}>
        <p style={{ fontSize: '0.8rem' }}>Saarthi - Treating drivers with dignity.</p>
      </footer>
    </div>
  );
};

export default Home;

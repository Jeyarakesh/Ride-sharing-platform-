import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import VerifyStudent from './pages/VerifyStudent';
import VerifyProfessional from './pages/VerifyProfessional';
import VerifySaarthi from './pages/VerifySaarthi';
import Dashboard from './pages/Dashboard';
import SaarthiDashboard from './pages/SaarthiDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/verify/student" element={<VerifyStudent />} />
          <Route path="/verify/professional" element={<VerifyProfessional />} />
          <Route path="/verify/saarthi" element={<VerifySaarthi />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/saarthi-dashboard" element={<SaarthiDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

router.post('/register', (req, res) => {
  try {
    const { 
      name, 
      email, 
      role, 
      drivingLicenseNumber, 
      drivingLicensePhoto, 
      vehicleType, 
      vehiclePhoto, 
      hasPreviousCharges 
    } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    if (role === 'saarthi') {
      if (hasPreviousCharges) {
        return res.status(400).json({ error: 'Saarthi onboarding requires a clean driving record with no outstanding charges.' });
      }
      if (!drivingLicenseNumber) {
        return res.status(400).json({ error: 'Driving License Number is required' });
      }
      if (!vehicleType) {
        return res.status(400).json({ error: 'Vehicle Type selection is required' });
      }
    }

    const userEmail = email || `${name.replace(/\s+/g, '').toLowerCase()}_${Date.now()}@example.com`;

    const db = readDB();
    let user = db.users.find(u => u.email === userEmail);
    
    if (!user) {
      user = {
        _id: Date.now().toString(),
        name,
        email: userEmail,
        role,
        verified: true,
        trustScore: role === 'saarthi' ? 5.0 : undefined,
        // Saarthi details
        ...(role === 'saarthi' && {
          drivingLicenseNumber,
          drivingLicensePhoto: drivingLicensePhoto || '',
          vehicleType,
          vehiclePhoto: vehiclePhoto || '',
          hasPreviousCharges: false
        })
      };
      db.users.push(user);
      writeDB(db);
    }

    res.json({ message: 'Success', user });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

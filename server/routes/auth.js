const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

router.post('/register', (req, res) => {
  try {
    const { name, email, role } = req.body;

    const userEmail = email || `${name.replace(/\s+/g, '').toLowerCase()}_${Date.now()}@example.com`;

    const db = readDB();
    let user = db.users.find(u => u.email === userEmail);
    
    if (!user) {
      user = {
        _id: Date.now().toString(),
        name,
        email: userEmail,
        role,
        verified: true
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

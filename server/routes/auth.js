const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Simple register/onboard endpoint for the prototype
router.post('/register', async (req, res) => {
  try {
    const { name, email, role, metaData } = req.body;

    // For this prototype, we'll just check if email exists. If so, return the user (simulate login)
    // If not, create a new user.
    
    // In a real app, email might be optional for Saarthis, but our schema requires it.
    // If email is not provided, we will generate a dummy one for the prototype.
    const userEmail = email || `${name.replace(/\s+/g, '').toLowerCase()}_${Date.now()}@example.com`;

    let user = await User.findOne({ email: userEmail });
    
    if (!user) {
      user = new User({
        name,
        email: userEmail,
        role,
        verified: true // Auto-verify for prototype demo purposes
      });
      await user.save();
    }

    res.json({ message: 'Success', user });
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

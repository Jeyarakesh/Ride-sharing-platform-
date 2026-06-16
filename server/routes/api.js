const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

// GET Corridors based on shift
router.get('/corridors', (req, res) => {
  try {
    const db = readDB();
    const shift = req.query.shift || 'morning';
    const filtered = db.corridors.filter(c => c.shift === shift);
    
    const enhancedCorridors = filtered.map((c, idx) => ({
      ...c,
      id: c._id,
      nextDepart: `${Math.floor(Math.random() * 15) + 5} mins`,
      seats: shift === 'morning' ? [3, 1, 4][idx % 3] : [2, 4, 0][idx % 3],
      max: shift === 'morning' ? [4, 4, 6][idx % 3] : [4, 6, 4][idx % 3]
    }));
    
    res.json(enhancedCorridors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create or join a ride group
router.post('/rides/join', (req, res) => {
  try {
    const { corridorId, fareProposal, userId } = req.body;
    const db = readDB();
    
    let rideGroup = db.rideGroups.find(r => r.corridor === corridorId && r.status === 'filling');
    
    if (!rideGroup) {
      rideGroup = {
        _id: Date.now().toString(),
        corridor: corridorId,
        fareProposal,
        status: 'filling',
        users: [userId]
      };
      db.rideGroups.push(rideGroup);
    } else {
      if (!rideGroup.users.includes(userId)) {
        rideGroup.users.push(userId);
      }
    }
    
    writeDB(db);
    res.json({ message: 'Joined ride group successfully', rideGroup });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Debug endpoint to view all data
router.get('/debug', (req, res) => {
  try {
    const db = readDB();
    res.json(db);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

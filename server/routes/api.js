const express = require('express');
const router = express.Router();
const Corridor = require('../models/Corridor');
const RideGroup = require('../models/RideGroup');

// Seed database endpoint for testing purposes
router.post('/seed', async (req, res) => {
  try {
    await Corridor.deleteMany({});
    
    const morningCorridors = [
      { name: 'Wakad → Hinjewadi Ph 2', shift: 'morning', saarthisCount: 4, trustScore: 4.8 },
      { name: 'Kothrud → Hinjewadi Ph 1', shift: 'morning', saarthisCount: 2, trustScore: 4.5 },
      { name: 'Baner → Hinjewadi Ph 3', shift: 'morning', saarthisCount: 3, trustScore: 4.9 },
    ];
    
    const eveningCorridors = [
      { name: 'Hinjewadi Ph 2 → Wakad', shift: 'evening', saarthisCount: 3, trustScore: 4.7 },
      { name: 'Hinjewadi Ph 1 → Kothrud', shift: 'evening', saarthisCount: 2, trustScore: 4.2 },
      { name: 'Hinjewadi Ph 3 → Baner', shift: 'evening', saarthisCount: 1, trustScore: 4.9 },
    ];

    await Corridor.insertMany([...morningCorridors, ...eveningCorridors]);
    res.json({ message: 'Database seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET Corridors based on shift
router.get('/corridors', async (req, res) => {
  try {
    const shift = req.query.shift || 'morning';
    const corridors = await Corridor.find({ shift });
    
    // We will attach some mock "seats" and "max" info to match frontend expectations
    // In a real app, this would come from aggregating active RideGroups for that corridor
    const enhancedCorridors = corridors.map((c, idx) => ({
      ...c.toObject(),
      id: c._id,
      nextDepart: `${Math.floor(Math.random() * 15) + 5} mins`,
      seats: shift === 'morning' ? [3, 1, 4][idx % 3] : [2, 4, 0][idx % 3], // mock data based on frontend index
      max: shift === 'morning' ? [4, 4, 6][idx % 3] : [4, 6, 4][idx % 3]
    }));
    
    res.json(enhancedCorridors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create or join a ride group
router.post('/rides/join', async (req, res) => {
  try {
    const { corridorId, fareProposal } = req.body;
    
    // Simplistic logic: Just create a new ride group or find an existing 'filling' one
    let rideGroup = await RideGroup.findOne({ corridor: corridorId, status: 'filling' });
    
    if (!rideGroup) {
      rideGroup = new RideGroup({
        corridor: corridorId,
        fareProposal,
        status: 'filling'
      });
      await rideGroup.save();
    }
    
    res.json({ message: 'Joined ride group successfully', rideGroup });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start a rush booking
router.post('/rides/rush', async (req, res) => {
  try {
    const { corridorId, fareProposal } = req.body;
    
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 mins from now
    
    const rushRide = new RideGroup({
      corridor: corridorId,
      fareProposal,
      isRush: true,
      status: 'filling',
      expiresAt
    });
    
    await rushRide.save();
    
    res.json({ message: 'Rush booking started', rushRide });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

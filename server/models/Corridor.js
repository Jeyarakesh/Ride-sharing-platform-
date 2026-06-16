const mongoose = require('mongoose');

const corridorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  shift: { type: String, enum: ['morning', 'evening'], required: true },
  saarthisCount: { type: Number, default: 0 },
  trustScore: { type: Number, default: 4.5 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Corridor', corridorSchema);

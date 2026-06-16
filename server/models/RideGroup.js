const mongoose = require('mongoose');

const rideGroupSchema = new mongoose.Schema({
  corridor: { type: mongoose.Schema.Types.ObjectId, ref: 'Corridor', required: true },
  riders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  saarthi: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  maxSeats: { type: Number, default: 4 },
  status: { type: String, enum: ['filling', 'ready', 'riding', 'completed', 'expired'], default: 'filling' },
  fareProposal: { type: Number, required: true },
  isRush: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date } // Used for rush bookings
});

module.exports = mongoose.model('RideGroup', rideGroupSchema);

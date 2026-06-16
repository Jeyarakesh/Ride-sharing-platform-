const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['student', 'professional', 'saarthi'], required: true },
  verified: { type: Boolean, default: false },
  trustScore: { type: Number, default: 5.0 }, // specifically for saarthis
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);

const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema({
  meetId: { type: String, required: true, unique: true },
  participants: [{
    userId: String,
    userName: String,
    socketId: String,
    joinedAt: { type: Date, default: Date.now }
  }],
  status: { type: String, enum: ['active', 'ended'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Meeting', meetingSchema);

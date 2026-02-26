const mongoose = require('mongoose');

const recordingSchema = new mongoose.Schema({
  meetId: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  recordingType: { type: String, enum: ['A', 'B', 'AB', 'A_audio', 'B_audio', 'AB_audio'], required: true },
  filename: { type: String, required: true },
  filepath: { type: String, required: true },
  duration: { type: Number, default: 0 },
  size: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Recording', recordingSchema);

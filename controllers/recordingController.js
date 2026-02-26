const Recording = require('../models/Recording');

const recordingController = {
  saveRecording: async (req, res) => {
    try {
      const { meetId, userId, userName, recordingType } = req.body;
      const file = req.file;

      console.log('Save recording request:', { meetId, userId, userName, recordingType, file: file ? 'present' : 'missing' });

      if (!file) {
        return res.status(400).json({ error: 'No recording file provided' });
      }

      const recording = new Recording({
        meetId,
        userId,
        userName,
        recordingType,
        filename: file.filename,
        filepath: file.path,
        size: file.size
      });

      const savedRecording = await recording.save();
      console.log('Recording saved:', savedRecording._id);
      res.json({ 
        message: 'Recording saved successfully', 
        recordingId: savedRecording._id 
      });
    } catch (error) {
      console.error('Save recording error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getRecordings: async (req, res) => {
    try {
      const recordings = await Recording.find();
      res.json(recordings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getRecordingsByMeet: async (req, res) => {
    try {
      const { meetId } = req.params;
      const recordings = await Recording.find({ meetId });
      res.json(recordings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = recordingController;

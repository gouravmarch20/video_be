const { v4: uuidv4 } = require('uuid');
const Meeting = require('../models/Meeting');

const activeMeetings = new Map();

const meetingController = {
  createMeeting: async (req, res) => {
    try {
      const meetId = uuidv4();
      const meeting = new Meeting({ meetId, participants: [], status: 'active' });
      await meeting.save();
      activeMeetings.set(meetId, meeting);
      res.json({ meetId, message: 'Meeting created successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getMeeting: async (req, res) => {
    try {
      const { meetId } = req.params;
      const meeting = await Meeting.findOne({ meetId });
      if (!meeting) {
        return res.status(404).json({ error: 'Meeting not found' });
      }
      res.json(meeting);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  endMeeting: async (req, res) => {
    try {
      const { meetId } = req.params;
      const meeting = await Meeting.findOneAndUpdate(
        { meetId },
        { status: 'ended' },
        { new: true }
      );
      if (!meeting) {
        return res.status(404).json({ error: 'Meeting not found' });
      }
      activeMeetings.delete(meetId);
      res.json({ message: 'Meeting ended successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = { meetingController, activeMeetings };

const express = require('express');
const { meetingController } = require('../controllers/meetingController');
const router = express.Router();

router.post('/create', meetingController.createMeeting);
router.get('/:meetId', meetingController.getMeeting);
router.post('/:meetId/end', meetingController.endMeeting);

module.exports = router;

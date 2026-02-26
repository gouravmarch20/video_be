const express = require('express');
const multer = require('multer');
const recordingController = require('../controllers/recordingController');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

router.post('/save', upload.single('recording'), recordingController.saveRecording);
router.get('/', recordingController.getRecordings);
router.get('/meet/:meetId', recordingController.getRecordingsByMeet);

module.exports = router;

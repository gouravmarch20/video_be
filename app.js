const express = require('express');
const cors = require('cors');
const meetingRoutes = require('./routes/meetingRoutes');
const recordingRoutes = require('./routes/recordingRoutes');
const fileRoutes = require('./routes/fileRoutes');

const app = express();

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World! Backend is deployed.' });
});

app.use('/api/meetings', meetingRoutes);
app.use('/api/recordings', recordingRoutes);
app.use('/api/files', fileRoutes);

module.exports = app;

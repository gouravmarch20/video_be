const mongoose = require('mongoose');
const http = require('http');
const socketIo = require('socket.io');
const fs = require('fs');
const path = require('path');
const app = require('./app');
const connectDB = require('./config/db');
const setupSignaling = require('./socket/signaling');
require('dotenv').config();

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

setupSignaling(io);

const PORT = process.env.PORT || 3000;

if (process.env.MONGO_URI) {
  connectDB()
    .then(() => {
      server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch(err => {
      console.error('MongoDB connection failed, starting without database');
      server.listen(PORT, () => {
        console.log(`Server running on port ${PORT} (no database)`);
      });
    });
} else {
  console.warn('MONGO_URI not set, starting without database');
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (no database)`);
  });
}

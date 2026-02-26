const { activeMeetings } = require('../controllers/meetingController');




const setupSignaling = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-meeting', ({ meetId, userId, userName }) => {
      socket.join(meetId);
      
      const meeting = activeMeetings.get(meetId);
      if (meeting) {
        meeting.participants.push({ userId, userName, socketId: socket.id });
        socket.to(meetId).emit('user-joined', { userId, userName, socketId: socket.id });
      }
    });

    socket.on('offer', ({ meetId, offer, to }) => {
      socket.to(to).emit('offer', { offer, from: socket.id });
    });

    socket.on('answer', ({ meetId, answer, to }) => {
      socket.to(to).emit('answer', { answer, from: socket.id });
    });

    socket.on('ice-candidate', ({ meetId, candidate, to }) => {
      socket.to(to).emit('ice-candidate', { candidate, from: socket.id });
    });

    socket.on('leave-meeting', ({ meetId, userId }) => {
      socket.to(meetId).emit('user-left', { userId, socketId: socket.id });
      socket.leave(meetId);
      
      const meeting = activeMeetings.get(meetId);
      if (meeting) {
        meeting.participants = meeting.participants.filter(p => p.socketId !== socket.id);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = setupSignaling;

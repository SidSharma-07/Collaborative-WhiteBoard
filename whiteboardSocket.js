const whiteboardSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected');
    
    socket.on('joinRoom', (roomId) => {
      socket.join(roomId);
      console.log(`User joined room ${roomId}`);
    });

    socket.on('drawing', (data) => {
      socket.to(data.roomId).emit('drawing', data);
    });

    socket.on('clearBoard', (roomId) => {
      socket.to(roomId).emit('clearBoard');
    });

    socket.on('saveBoard', async (roomId) => {
      // In a real app, you would save to database here
      console.log(`Saving board state for room ${roomId}`);
    });

    socket.on('getBoardState', (roomId) => {
      // In a real app, you would fetch from database here
      socket.emit('boardState', { roomId, imageData: null });
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });
};

module.exports = whiteboardSocket;
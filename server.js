const app = require('./app');
const http = require('http');
const socketio = require('socket.io');
const whiteboardSocket = require('./sockets/whiteboardSocket');

const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Initialize socket
whiteboardSocket(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
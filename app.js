const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const boardRoutes = require('./routes/boardRoutes');
const roomRoutes = require('./routes/roomRoutes');

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/boards', boardRoutes);
app.use('/api/rooms', roomRoutes);

module.exports = app;
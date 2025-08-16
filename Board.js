const mongoose = require('mongoose');

const BoardSchema = new mongoose.Schema({
  roomId: {
    type: String,
    required: true,
    unique: true
  },
  imageData: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Board', BoardSchema);
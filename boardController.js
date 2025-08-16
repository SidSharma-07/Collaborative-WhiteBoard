const Board = require('../models/Board');

exports.saveBoard = async (req, res) => {
  try {
    const { roomId, imageData } = req.body;
    
    let board = await Board.findOne({ roomId });
    
    if (board) {
      board.imageData = imageData;
      board.updatedAt = Date.now();
    } else {
      board = new Board({ roomId, imageData });
    }
    
    await board.save();
    res.status(200).json({ success: true, board });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getBoard = async (req, res) => {
  try {
    const { roomId } = req.params;
    const board = await Board.findOne({ roomId });
    
    if (!board) {
      return res.status(404).json({ success: false, error: 'Board not found' });
    }
    
    res.status(200).json({ success: true, board });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
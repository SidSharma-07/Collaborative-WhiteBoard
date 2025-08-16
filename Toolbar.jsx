import React, { useState } from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { useSocket } from '../context/SocketContext';

const Toolbar = ({ roomId }) => {
  const [color, setColor] = useState('#000000');
  const [lineWidth, setLineWidth] = useState(5);
  const [tool, setTool] = useState('pen');
  const { clearCanvas } = useCanvas();
  const { socket } = useSocket();

  const handleClear = () => {
    clearCanvas();
    socket.emit('clearBoard', roomId);
  };

  const handleSave = () => {
    socket.emit('saveBoard', roomId);
  };

  return (
    <div className="toolbar">
      <select value={tool} onChange={(e) => setTool(e.target.value)}>
        <option value="pen">Pen</option>
        <option value="eraser">Eraser</option>
      </select>
      <input 
        type="color" 
        value={color} 
        onChange={(e) => setColor(e.target.value)} 
      />
      <input 
        type="range" 
        min="1" 
        max="20" 
        value={lineWidth} 
        onChange={(e) => setLineWidth(e.target.value)} 
      />
      <button onClick={handleClear}>Clear</button>
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default Toolbar;
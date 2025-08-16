import React, { useEffect, useRef } from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { useSocket } from '../context/SocketContext';

const Canvas = ({ roomId }) => {
  const canvasRef = useRef(null);
  const { startDrawing, draw, stopDrawing, clearCanvas } = useCanvas(canvasRef);
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    // Listen for drawing events from other users
    socket.on('drawing', (data) => {
      const { x, y, type, color, lineWidth, prevX, prevY } = data;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (type === 'start') {
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else if (type === 'draw') {
        ctx.lineTo(x, y);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      } else if (type === 'erase') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineTo(x, y);
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
      }
    });

    // Load saved board state
    socket.emit('getBoardState', roomId);
    socket.on('boardState', (data) => {
      if (data && data.imageData) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = data.imageData;
      }
    });

    return () => {
      socket.off('drawing');
      socket.off('boardState');
    };
  }, [socket, roomId]);

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      width={window.innerWidth - 300}
      height={window.innerHeight - 100}
    />
  );
};

export default Canvas;
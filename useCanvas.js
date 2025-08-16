import { useRef, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';

export const useCanvas = (canvasRef) => {
  const isDrawing = useRef(false);
  const { socket } = useSocket();

  const startDrawing = (e) => {
    isDrawing.current = true;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    
    if (socket) {
      socket.emit('drawing', {
        x: e.nativeEvent.offsetX,
        y: e.nativeEvent.offsetY,
        type: 'start',
        roomId: window.location.pathname.split('/')[2]
      });
    }
  };

  const draw = (e) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
    
    if (socket) {
      socket.emit('drawing', {
        x: e.nativeEvent.offsetX,
        y: e.nativeEvent.offsetY,
        type: 'draw',
        color: ctx.strokeStyle,
        lineWidth: ctx.lineWidth,
        roomId: window.location.pathname.split('/')[2]
      });
    }
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return { startDrawing, draw, stopDrawing, clearCanvas };
};
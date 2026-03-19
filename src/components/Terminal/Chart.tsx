import React, { useRef, useEffect } from 'react';
import { Stock } from '../../types';
import './Chart.css';

interface ChartProps {
  ticker: Stock;
}

const Chart: React.FC<ChartProps> = ({ ticker }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    // This is a simplified chart. A real implementation would have a history of prices.
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`${ticker.ticker} Price: $${ticker.price.toFixed(2)}`, 10, 20);

    // Draw a simple line representing the price
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.strokeStyle = ticker.price > 100 ? 'green' : 'red'; // Example logic
    ctx.stroke();

  }, [ticker, ticker.price]);

  return (
    <div className="chart">
      <canvas ref={canvasRef} width="500" height="100" />
    </div>
  );
};

export default Chart;

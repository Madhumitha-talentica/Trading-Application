import React, { useRef, useEffect } from 'react';
import type { Ticker } from '../../types';
import './Chart.css';


interface ChartProps {
  ticker: Ticker;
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

    // Draw price history as a line chart
    const history = ticker.history;
    if (history.length > 1) {
      const minPrice = Math.min(...history.map(h => h.price));
      const maxPrice = Math.max(...history.map(h => h.price));
      const priceRange = maxPrice - minPrice || 1;

      // Draw Y axis (price) labels
      ctx.save();
      ctx.fillStyle = '#888';
      ctx.font = '12px Arial';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      // 3 ticks: min, mid, max
      for (let i = 0; i <= 2; i++) {
        const price = minPrice + (i * (maxPrice - minPrice) / 2);
        const y = height - ((price - minPrice) / priceRange) * (height - 20) - 10;
        ctx.fillText(price.toFixed(2), 45, y);
        // Draw grid line
        ctx.strokeStyle = '#eee';
        ctx.beginPath();
        ctx.moveTo(50, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Draw X axis (time) labels
      ctx.save();
      ctx.fillStyle = '#888';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      // 3 ticks: first, middle, last
      const timeIndices = [0, Math.floor((history.length - 1) / 2), history.length - 1];
      timeIndices.forEach(i => {
        const x = 50 + (i / (history.length - 1)) * (width - 50);
        const date = new Date(history[i].time);
        const label = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
        ctx.fillText(label, x, height - 15);
      });
      ctx.restore();

      // Draw the price line
      ctx.save();
      ctx.beginPath();
      history.forEach((point, i) => {
        const x = 50 + (i / (history.length - 1)) * (width - 50);
        const y = height - ((point.price - minPrice) / priceRange) * (height - 20) - 10;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.strokeStyle = '#4caf50';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    } else if (history.length === 1) {
      // Draw a flat line for a single price point
      const y = height / 2;
      ctx.beginPath();
      ctx.moveTo(50, y);
      ctx.lineTo(width, y);
      ctx.strokeStyle = '#4caf50';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw current price label
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`${ticker.name} Price: $${ticker.price.toFixed(2)}`, 10, 20);
  }, [ticker, ticker.price, ticker.history]);

  return (
    <div className="chart">
      <canvas ref={canvasRef} width="500" height="100" />
    </div>
  );
};

export default Chart;

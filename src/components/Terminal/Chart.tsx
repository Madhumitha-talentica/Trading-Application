import React, { useRef, useEffect } from 'react';
import type { Ticker } from '../../types';
import './Chart.css';

interface ChartProps {
    ticker: Ticker;
}

const Chart: React.FC<ChartProps> = ({ ticker }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current || ticker.history.length < 2) return;

        const svg = svgRef.current;
        const { width, height } = svg.getBoundingClientRect();
        const padding = 20;

        const prices = ticker.history.map(p => p.price);
        const maxPrice = Math.max(...prices);
        const minPrice = Math.min(...prices);
        const priceRange = maxPrice - minPrice;

        const xScale = (index: number) => {
            return (index / (ticker.history.length - 1)) * (width - padding * 2) + padding;
        };

        const yScale = (price: number) => {
            if (priceRange === 0) {
                return height / 2;
            }
            return height - ((price - minPrice) / priceRange) * (height - padding * 2) - padding;
        };

        const pathData = ticker.history
            .map((point, i) => {
                const x = xScale(i);
                const y = yScale(point.price);
                return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
            })
            .join(' ');

        const path = svg.querySelector('path');
        if (path) {
            path.setAttribute('d', pathData);
        }

    }, [ticker.history]);

    return (
        <div className="chart">
            <svg ref={svgRef} width="100%" height="100%">
                <path d="" stroke="#007bff" strokeWidth="2" fill="none" />
            </svg>
        </div>
    );
};

export default Chart;

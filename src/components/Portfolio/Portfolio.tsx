import React from 'react';
import type { Holding, Trade, Ticker } from '../../types';
import './Portfolio.css';

interface PortfolioProps {
    balance: number;
    holdings: Holding[];
    trades: Trade[];
    tickers: Ticker[];
}

const Portfolio: React.FC<PortfolioProps> = ({ balance, holdings, trades, tickers }) => {
    const totalValue = balance + holdings.reduce((acc, h) => {
        const ticker = tickers.find(t => t.name === h.ticker);
        return acc + (ticker ? ticker.price * h.amount : h.purchasePrice * h.amount);
    }, 0);

    const profitLoss = totalValue - 100000;

    return (
        <div className="portfolio">
            <h2>Portfolio</h2>
            <div className="balance">
                <span>Balance:</span>
                <span>${balance.toFixed(2)}</span>
            </div>
            <div className="total-value">
                <span>Total Value:</span>
                <span>${totalValue.toFixed(2)}</span>
            </div>
            <div className="profit-loss">
                <span>Profit/Loss:</span>
                <span className={profitLoss >= 0 ? 'positive' : 'negative'}>
                    ${profitLoss.toFixed(2)}
                </span>
            </div>

            <h3>Holdings</h3>
            <ul>
                {holdings.map((holding) => (
                    <li key={holding.ticker}>
                        <span>{holding.ticker}</span>
                        <span>{holding.amount}</span>
                    </li>
                ))}
            </ul>

            <h3>Trade History</h3>
            <ul>
                {trades.map((trade, index) => (
                    <li key={index}>
                        <span>{trade.type} {trade.ticker}</span>
                        <span>{trade.amount} @ ${trade.price.toFixed(2)}</span>
                        <span>{new Date(trade.time).toLocaleTimeString()}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Portfolio;

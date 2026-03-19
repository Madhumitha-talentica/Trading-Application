import React, { useState } from 'react';
import type { Stock, Order, OrderType } from '../../types';
import { orderMatchingEngine } from '../../utils/orderMatchingEngine';
import './TradeExecution.css';

interface TradeExecutionProps {
  ticker: Stock;
}

const TradeExecution: React.FC<TradeExecutionProps> = ({ ticker }) => {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [shares, setShares] = useState('');
  const [price, setPrice] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('market');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numShares = parseInt(shares, 10);
    const limitPrice = parseFloat(price);

    if (isNaN(numShares) || numShares <= 0) {
      alert('Please enter a valid number of shares.');
      return;
    }

    if (orderType === 'limit' && (isNaN(limitPrice) || limitPrice <= 0)) {
      alert('Please enter a valid limit price.');
      return;
    }

    const order: Omit<Order, 'id' | 'status' | 'timestamp'> = {
      ticker: ticker.ticker,
      side,
      shares: numShares,
      price: orderType === 'limit' ? limitPrice : ticker.price, // Use ticker price for market order
      type: orderType,
    };

    orderMatchingEngine.addOrder({
      ...order,
      id: new Date().toISOString(),
      status: 'pending',
      timestamp: new Date(),
    });

    setShares('');
    setPrice('');
  };

  return (
    <div className="trade-execution">
      <h3>Trade {ticker.ticker}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Side</label>
          <select value={side} onChange={(e) => setSide(e.target.value as 'buy' | 'sell')}>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </div>
        <div className="form-group">
          <label>Order Type</label>
          <select value={orderType} onChange={(e) => setOrderType(e.target.value as OrderType)}>
            <option value="market">Market</option>
            <option value="limit">Limit</option>
          </select>
        </div>
        <div className="form-group">
          <label>Shares</label>
          <input type="number" value={shares} onChange={(e) => setShares(e.target.value)} />
        </div>
        {orderType === 'limit' && (
          <div className="form-group">
            <label>Limit Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
        )}
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default TradeExecution;

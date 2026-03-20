
import React, { useState } from 'react';
import type { Stock } from '../../types';
import useStore from '../../store/useStore';
import './Watchlist.css';

interface WatchlistProps {
  stocks: Stock[];
}


const Watchlist: React.FC<WatchlistProps> = ({ stocks }) => {
  const [newTicker, setNewTicker] = useState('');
  const selectedTicker = useStore((state) => state.selectedTicker);
  const setSelectedTicker = useStore((state) => state.setSelectedTicker);

  const handleAddTicker = () => {
    if (newTicker) {
      // In a real app, you'd fetch data for this new ticker.
      // Here, we'll just add it with a default price.
      // addStock({ name: newTicker.toUpperCase(), price: 0, change: 0, history: [] });
      setNewTicker('');
    }
  };

  return (
    <div className="watchlist">
      <h2>Watchlist</h2>
      <div className="add-ticker">
        <input
          type="text"
          value={newTicker}
          onChange={(e) => setNewTicker(e.target.value)}
          placeholder="Add Ticker"
        />
        <button onClick={handleAddTicker}>Add</button>
      </div>
      <ul>
        {stocks.map((stock) => (
          <li
            key={stock.ticker}
            className={stock.ticker === selectedTicker ? 'selected' : ''}
            onClick={() => setSelectedTicker(stock.ticker)}
            style={{ cursor: 'pointer' }}
          >
            <span className="ticker-name">{stock.ticker}</span>
            <span className="ticker-price">${stock.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Watchlist;

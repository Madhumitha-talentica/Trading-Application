import React, { useState } from 'react';
import { Stock } from '../../types';
import useStore from '../../store/useStore';
import './Watchlist.css';

interface WatchlistProps {
  stocks: Stock[];
}

const Watchlist: React.FC<WatchlistProps> = ({ stocks }) => {
  const [newTicker, setNewTicker] = useState('');
  const addStock = useStore((state) => state.stocks);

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
          <li key={stock.ticker}>
            <span className="ticker-name">{stock.ticker}</span>
            <span className="ticker-price">${stock.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Watchlist;

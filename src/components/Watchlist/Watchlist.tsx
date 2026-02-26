import React from 'react';
import type { Ticker } from '../../types';
import './Watchlist.css';

interface WatchlistProps {
    tickers: Ticker[];
    selectedTicker: Ticker | null;
    onSelectTicker: (ticker: Ticker) => void;
    onAddTicker: (ticker: string) => void;
}

const Watchlist: React.FC<WatchlistProps> = ({ tickers, selectedTicker, onSelectTicker, onAddTicker }) => {
    const [newTicker, setNewTicker] = React.useState('');

    const handleAddTicker = () => {
        if (newTicker) {
            onAddTicker(newTicker.toUpperCase());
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
                {tickers.map((ticker) => (
                    <li 
                        key={ticker.name} 
                        onClick={() => onSelectTicker(ticker)}
                        className={selectedTicker?.name === ticker.name ? 'selected' : ''}
                    >
                        <span className="ticker-name">{ticker.name}</span>
                        <span className="ticker-price">${ticker.price.toFixed(2)}</span>
                        <span className={`ticker-change ${ticker.change >= 0 ? 'positive' : 'negative'}`}>
                            {ticker.change.toFixed(2)}%
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Watchlist;

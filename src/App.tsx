import React, { useState, useEffect, useCallback } from 'react';
import type { Ticker, Holding, Trade, LimitOrder } from './types';
import { startMockPriceEngine } from './utils/mockPriceEngine';
import Watchlist from './components/Watchlist/Watchlist';
import Terminal from './components/Terminal/Terminal';
import Portfolio from './components/Portfolio/Portfolio';
import './App.css';

const App: React.FC = () => {
    const [tickers, setTickers] = useState<Ticker[]>([]);
    const [selectedTicker, setSelectedTicker] = useState<Ticker | null>(null);
    const [balance, setBalance] = useState<number>(() => {
        const savedBalance = localStorage.getItem('balance');
        return savedBalance ? parseFloat(savedBalance) : 100000;
    });
    const [holdings, setHoldings] = useState<Holding[]>(() => {
        const savedHoldings = localStorage.getItem('holdings');
        return savedHoldings ? JSON.parse(savedHoldings) : [];
    });
    const [trades, setTrades] = useState<Trade[]>(() => {
        const savedTrades = localStorage.getItem('trades');
        return savedTrades ? JSON.parse(savedTrades) : [];
    });
    const [limitOrders, setLimitOrders] = useState<LimitOrder[]>(() => {
        const savedLimitOrders = localStorage.getItem('limitOrders');
        return savedLimitOrders ? JSON.parse(savedLimitOrders) : [];
    });

    const handleTrade = useCallback((trade: Trade) => {
        setTrades(prev => [trade, ...prev]);

        if (trade.type === 'Buy') {
            setBalance(prev => prev - trade.price * trade.amount);
            const existingHolding = holdings.find(h => h.ticker === trade.ticker);
            if (existingHolding) {
                setHoldings(holdings.map(h =>
                    h.ticker === trade.ticker
                        ? { ...h, amount: h.amount + trade.amount }
                        : h
                ));
            } else {
                setHoldings([...holdings, { ticker: trade.ticker, amount: trade.amount, purchasePrice: trade.price }]);
            }
        } else { // Sell
            setBalance(prev => prev + trade.price * trade.amount);
            setHoldings(holdings.map(h =>
                h.ticker === trade.ticker
                    ? { ...h, amount: h.amount - trade.amount }
                    : h
            ).filter(h => h.amount > 0));
        }
    }, [holdings]);

    const checkLimitOrders = useCallback((currentTickers: Ticker[]) => {
        const ordersToExecute: LimitOrder[] = [];
        const remainingOrders: LimitOrder[] = [];

        limitOrders.forEach(order => {
            const ticker = currentTickers.find(t => t.name === order.ticker);
            if (!ticker) {
                remainingOrders.push(order);
                return;
            };

            if (
                (order.type === 'Buy' && ticker.price <= order.price) ||
                (order.type === 'Sell' && ticker.price >= order.price)
            ) {
                ordersToExecute.push(order);
            } else {
                remainingOrders.push(order);
            }
        });

        if (ordersToExecute.length > 0) {
            ordersToExecute.forEach(order => {
                handleTrade({
                    ticker: order.ticker,
                    type: order.type,
                    amount: order.amount,
                    price: order.price, // Execute at the limit price
                    time: Date.now(),
                });
            });
            setLimitOrders(remainingOrders);
        }
    }, [limitOrders, handleTrade]);

    useEffect(() => {
        startMockPriceEngine(setTickers);
    }, []);

    useEffect(() => {
        checkLimitOrders(tickers);
    }, [tickers, checkLimitOrders]);

    useEffect(() => {
        if (selectedTicker) {
            const updatedSelected = tickers.find(t => t.name === selectedTicker.name);
            if (updatedSelected) {
                setSelectedTicker(updatedSelected);
            }
        }
    }, [tickers, selectedTicker]);

    useEffect(() => {
        localStorage.setItem('balance', balance.toString());
        localStorage.setItem('holdings', JSON.stringify(holdings));
        localStorage.setItem('trades', JSON.stringify(trades));
        localStorage.setItem('limitOrders', JSON.stringify(limitOrders));
    }, [balance, holdings, trades, limitOrders]);

    const handleAddTicker = (tickerName: string) => {
        if (!tickers.some(t => t.name === tickerName)) {
            // In a real app, you'd fetch data for this new ticker.
            // Here, we'll just add it with a default price.
            const newTicker: Ticker = { name: tickerName, price: 0, change: 0, history: [] };
            setTickers(prev => [...prev, newTicker]);
        }
    };

    return (
        <div className="app">
            <Watchlist 
                tickers={tickers} 
                selectedTicker={selectedTicker}
                onSelectTicker={setSelectedTicker}
                onAddTicker={handleAddTicker} 
            />
            <Terminal
                selectedTicker={selectedTicker}
                balance={balance}
                holdings={holdings}
                onTrade={handleTrade}
                onSetLimitOrder={(order) => setLimitOrders(prev => [...prev, order])}
            />
            <Portfolio balance={balance} holdings={holdings} trades={trades} tickers={tickers} />
        </div>
    );
};

export default App;

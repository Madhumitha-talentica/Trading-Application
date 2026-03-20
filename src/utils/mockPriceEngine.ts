import type { Ticker } from '../types';

const initialTickers: Ticker[] = [
    { name: 'AAPL', price: 150.0, change: 0, history: [{ time: Date.now(), price: 150.0 }] },
    { name: 'GOOGL', price: 2800.0, change: 0, history: [{ time: Date.now(), price: 2800.0 }] },
    { name: 'MSFT', price: 300.0, change: 0, history: [{ time: Date.now(), price: 300.0 }] },
    { name: 'AMZN', price: 3400.0, change: 0, history: [{ time: Date.now(), price: 3400.0 }] },
];

let tickers: Ticker[] = initialTickers;

const updatePrice = (ticker: Ticker): Ticker => {
    const changePercent = (Math.random() - 0.5) * 0.01; // Max 0.5% change
    const newPrice = ticker.price * (1 + changePercent);
    const change = (newPrice - ticker.history[0].price) / ticker.history[0].price * 100;
    const newHistory = [...ticker.history, { time: Date.now(), price: newPrice }];

    return {
        ...ticker,
        price: newPrice,
        change,
        history: newHistory.slice(-100), // Keep last 100 points
    };
};

export const startMockPriceEngine = (callback: (tickers: Ticker[]) => void) => {
    setInterval(() => {
        tickers = tickers.map(updatePrice);
        callback(tickers);
    }, 1000);
};

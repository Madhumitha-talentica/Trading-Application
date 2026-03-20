import { create } from 'zustand';
import type { Order, Stock, PortfolioItem } from '../types';
import { startMockPriceEngine } from '../utils/mockPriceEngine';

interface AppState {
  stocks: Stock[];
  portfolio: PortfolioItem[];
  orders: Order[];
  log: string[];
  selectedTicker: string | null;
  setSelectedTicker: (ticker: string) => void;
  addOrder: (order: Order) => void;
  updateStockPrice: (ticker: string, price: number) => void;
  executeTrade: (trade: {
    ticker: string;
    shares: number;
    price: number;
    side: 'buy' | 'sell';
  }) => void;
  logMessage: (message: string) => void;
}


const useStore = create<AppState>((set, get) => ({
  stocks: [
    { ticker: 'AAPL', price: 150.0 },
    { ticker: 'GOOGL', price: 2800.0 },
    { ticker: 'MSFT', price: 300.0 },
    { ticker: 'AMZN', price: 3400.0 },
  ],
  portfolio: [
    { ticker: 'AAPL', shares: 10, purchasePrice: 145.0 },
    { ticker: 'GOOGL', shares: 2, purchasePrice: 2750.0 },
  ],
  orders: [],
  log: [],
  selectedTicker: 'AAPL',
  setSelectedTicker: (ticker) => set(() => ({ selectedTicker: ticker })),

  addOrder: (order) => set((state) => ({ orders: [...state.orders, order] })),

  updateStockPrice: (ticker, price) =>
    set((state) => ({
      stocks: state.stocks.map((stock) =>
        stock.ticker === ticker ? { ...stock, price } : stock
      ),
    })),

  executeTrade: (trade) =>
    set((state) => {
      const { ticker, shares, price, side } = trade;
      let newPortfolio = [...state.portfolio];
      const existingHolding = newPortfolio.find((item) => item.ticker === ticker);

      if (side === 'buy') {
        if (existingHolding) {
          const totalShares = existingHolding.shares + shares;
          const newAveragePrice =
            (existingHolding.shares * existingHolding.purchasePrice + shares * price) /
            totalShares;
          newPortfolio = newPortfolio.map((item) =>
            item.ticker === ticker
              ? { ...item, shares: totalShares, purchasePrice: newAveragePrice }
              : item
          );
        } else {
          newPortfolio.push({ ticker, shares, purchasePrice: price });
        }
      } else {
        // Sell
        if (existingHolding && existingHolding.shares >= shares) {
          const newShares = existingHolding.shares - shares;
          if (newShares > 0) {
            newPortfolio = newPortfolio.map((item) =>
              item.ticker === ticker ? { ...item, shares: newShares } : item
            );
          } else {
            newPortfolio = newPortfolio.filter((item) => item.ticker !== ticker);
          }
        } else {
          // Not enough shares to sell
          console.error(`Not enough ${ticker} shares to sell.`);
          return state;
        }
      }
      return { portfolio: newPortfolio };
    }),

  logMessage: (message) =>
    set((state) => ({ log: [message, ...state.log.slice(0, 99)] })),
}));



// Subscribe to price updates from the mock price engine
import type { Ticker } from '../types';
startMockPriceEngine((tickers: Ticker[]) => {
  tickers.forEach((ticker) => {
    // Map Ticker.name to Stock.ticker
    useStore.getState().updateStockPrice(ticker.name, ticker.price);
  });
});

export default useStore;

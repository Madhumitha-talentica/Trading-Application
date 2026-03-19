export interface Ticker {
    name: string;
    price: number;
    change: number;
    history: { time: number; price: number }[];
}

export interface Holding {
    ticker: string;
    amount: number;
    purchasePrice: number;
}

export interface Trade {
    ticker: string;
    type: 'Buy' | 'Sell';
    amount: number;
    price: number;
    time: number;
}

export interface LimitOrder {
    ticker: string;
    price: number;
    amount: number;
    type: 'Buy' | 'Sell';
}

export type OrderStatus = 'pending' | 'executed' | 'cancelled';

export type OrderType = 'market' | 'limit';

export type Order = {
  id: string;
  ticker: string;
  side: 'buy' | 'sell';
  shares: number;
  price: number;
  type: OrderType;
  status: OrderStatus;
  timestamp: Date;
};

export type Stock = {
  ticker: string;
  price: number;
};

export type PortfolioItem = {
  ticker: string;
  shares: number;
  purchasePrice: number;
};

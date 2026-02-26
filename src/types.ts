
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

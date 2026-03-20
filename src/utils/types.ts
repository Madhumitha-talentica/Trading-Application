export type Ticker = {
    name: string;
    price: number;
    change: number;
    history: { time: number; price: number }[];
};

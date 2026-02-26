import React, { useState } from 'react';
import type { Ticker, Holding, Trade, LimitOrder } from '../../types';
import './TradeExecution.css';

interface TradeExecutionProps {
    ticker: Ticker;
    balance: number;
    holdings: Holding[];
    onTrade: (trade: Trade) => void;
    onSetLimitOrder: (order: LimitOrder) => void;
}

const TradeExecution: React.FC<TradeExecutionProps> = ({ ticker, balance, holdings, onTrade, onSetLimitOrder }) => {
    const [tradeType, setTradeType] = useState<'Buy' | 'Sell'>('Buy');
    const [amount, setAmount] = useState('');
    const [limitPrice, setLimitPrice] = useState('');

    const handleTrade = () => {
        const tradeAmount = parseFloat(amount);
        if (isNaN(tradeAmount) || tradeAmount <= 0) {
            alert('Please enter a valid amount.');
            return;
        }

        if (tradeType === 'Buy' && balance < ticker.price * tradeAmount) {
            alert('Insufficient funds.');
            return;
        }

        const holding = holdings.find(h => h.ticker === ticker.name);
        if (tradeType === 'Sell' && (!holding || holding.amount < tradeAmount)) {
            alert('Insufficient holdings.');
            return;
        }

        onTrade({
            ticker: ticker.name,
            type: tradeType,
            amount: tradeAmount,
            price: ticker.price,
            time: Date.now(),
        });
        setAmount('');
    };

    const handleSetLimitOrder = () => {
        const orderAmount = parseFloat(amount);
        const price = parseFloat(limitPrice);

        if (isNaN(orderAmount) || orderAmount <= 0 || isNaN(price) || price <= 0) {
            alert('Please enter a valid amount and price.');
            return;
        }

        onSetLimitOrder({
            ticker: ticker.name,
            price: price,
            amount: orderAmount,
            type: tradeType,
        });
        setAmount('');
        setLimitPrice('');
    };

    return (
        <div className="trade-execution">
            <h3>Trade {ticker.name}</h3>
            <div className="trade-form">
                <div className="form-group">
                    <label>Type</label>
                    <select value={tradeType} onChange={(e) => setTradeType(e.target.value as 'Buy' | 'Sell')}>
                        <option value="Buy">Buy</option>
                        <option value="Sell">Sell</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Amount</label>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </div>
                <button onClick={handleTrade}>Market Order</button>
            </div>
            <div className="limit-order-form">
                <h4>Limit Order</h4>
                <div className="form-group">
                    <label>Trigger Price</label>
                    <input type="number" value={limitPrice} onChange={(e) => setLimitPrice(e.target.value)} />
                </div>
                <button onClick={handleSetLimitOrder}>Set Limit Order</button>
            </div>
        </div>
    );
};

export default TradeExecution;

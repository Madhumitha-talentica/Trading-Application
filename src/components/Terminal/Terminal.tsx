import React from 'react';
import type { Ticker, Holding, Trade, LimitOrder } from '../../types';
import Chart from './Chart';
import TradeExecution from './TradeExecution';
import './Terminal.css';

interface TerminalProps {
    selectedTicker: Ticker | null;
    balance: number;
    holdings: Holding[];
    onTrade: (trade: Trade) => void;
    onSetLimitOrder: (order: LimitOrder) => void;
}

const Terminal: React.FC<TerminalProps> = ({ selectedTicker, balance, holdings, onTrade, onSetLimitOrder }) => {
    return (
        <div className="terminal">
            <div className="chart-container">
                {selectedTicker ? <Chart ticker={selectedTicker} /> : <div className="placeholder">Select a ticker to view the chart</div>}
            </div>
             <div className="trade-execution-container">
                {selectedTicker && (
                    <TradeExecution
                        ticker={selectedTicker}
                        balance={balance}
                        holdings={holdings}
                        onTrade={onTrade}
                        onSetLimitOrder={onSetLimitOrder}
                    />
                )}
            </div>
        </div>
    );
};

export default Terminal;

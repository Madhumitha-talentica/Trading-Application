import React from 'react';

import useStore from '../../store/useStore';
import Chart from './Chart';
import TradeExecution from './TradeExecution';
import './Terminal.css';
import type { Ticker } from '../../types';



const Terminal: React.FC = () => {

  const stocks = useStore((state) => state.stocks);
  const selectedTickerSymbol = useStore((state) => state.selectedTicker);
  const log = useStore((state) => state.log);


  // Get tickers with history from the mock price engine
  const [tickers, setTickers] = React.useState<Ticker[]>([]);
  React.useEffect(() => {
    import('../../utils/mockPriceEngine').then(({ startMockPriceEngine }) => {
      startMockPriceEngine(setTickers);
    });
  }, []);

  // Find the ticker with history for the selected symbol
  const selectedTicker = selectedTickerSymbol && tickers.find(t => t.name === selectedTickerSymbol);
  // Find the stock for the selected symbol (for trade execution)
  const selectedStock = selectedTickerSymbol && stocks.find(s => s.ticker === selectedTickerSymbol);

  return (
    <div className="terminal">
      <div className="chart-container">
        {selectedTicker ? <Chart ticker={selectedTicker} /> : <div className="placeholder">Select a ticker to view the chart</div>}
      </div>
      <div className="trade-execution-container">
        {selectedStock ? <TradeExecution ticker={selectedStock} /> : <div className="placeholder">Select a ticker to trade</div>}
      </div>
      <div className="log-container">
        <h3>Activity Log</h3>
        <ul>
          {log.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Terminal;

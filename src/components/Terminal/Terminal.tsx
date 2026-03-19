import React from 'react';
import useStore from '../../store/useStore';
import Chart from './Chart';
import TradeExecution from './TradeExecution';
import './Terminal.css';

const Terminal: React.FC = () => {
  const selectedTicker = useStore((state) => state.stocks[0]); // Default to first stock for now
  const log = useStore((state) => state.log);

  return (
    <div className="terminal">
      <div className="chart-container">
        {selectedTicker ? <Chart ticker={selectedTicker} /> : <div className="placeholder">Select a ticker to view the chart</div>}
      </div>
      <div className="trade-execution-container">
        {selectedTicker && <TradeExecution ticker={selectedTicker} />}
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

import useStore from './store/useStore';
import { orderMatchingEngine } from './utils/orderMatchingEngine';
import Portfolio from './components/Portfolio/Portfolio';
import Watchlist from './components/Watchlist/Watchlist';
import Terminal from './components/Terminal/Terminal';
import './App.css';

function App() {
  const stocks = useStore((state: { stocks: any; }) => state.stocks);

  // Initialize the order matching engine
  orderMatchingEngine;

  return (
    <div className="App">
      <div className="container">
        <div className="left-pane">
          <Watchlist stocks={stocks} />
          <Portfolio />
        </div>
        <div className="right-pane">
          <Terminal />
        </div>
      </div>
    </div>
  );
}

export default App;

import React from 'react';
import useStore from '../../store/useStore';
import './Portfolio.css';

const Portfolio: React.FC = () => {
  const { portfolio, orders } = useStore();

  return (
    <div className="portfolio">
      <h2>Portfolio</h2>
      <ul>
        {portfolio.map((item) => (
          <li key={item.ticker}>
            <span>{item.ticker}</span>
            <span>{item.shares} @ ${item.purchasePrice.toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <h3>Order History</h3>
      <ul>
        {orders
          .filter((order) => order.status === 'executed')
          .map((order) => (
            <li key={order.id}>
              <span>{order.side.toUpperCase()} {order.ticker}</span>
              <span>{order.shares} @ ${order.price.toFixed(2)}</span>
              <span>{new Date(order.timestamp).toLocaleTimeString()}</span>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Portfolio;

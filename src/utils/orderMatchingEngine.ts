import type { Order, Stock } from '../types';
import useStore from '../store/useStore';

class OrderMatchingEngine {
  private pendingOrders: Order[] = [];
  private unsubscribe: () => void;

  constructor() {
    this.unsubscribe = useStore.subscribe(
      (state: { stocks: Stock[] }) => state.stocks,
      (stocks: Stock[]) => this.checkOrders(stocks),
      { fireImmediately: true }
    );
  }

  public addOrder(order: Order) {
    if (order.type === 'market') {
      this.executeOrder(order);
    } else if (order.type === 'limit') {
      this.pendingOrders.push(order);
      useStore.getState().addOrder(order);
      useStore.getState().logMessage(`Limit order placed for ${order.ticker} at $${order.price.toFixed(2)}`);
    }
  }

  private checkOrders(stocks: Stock[]) {
    const executableOrders: Order[] = [];
    this.pendingOrders = this.pendingOrders.filter((order) => {
      const stock = stocks.find((s) => s.ticker === order.ticker);
      if (!stock) return true; // Keep order if stock not found

      const shouldExecute =
        (order.side === 'buy' && stock.price <= order.price) ||
        (order.side === 'sell' && stock.price >= order.price);

      if (shouldExecute) {
        executableOrders.push(order);
        return false; // Remove from pending
      }
      return true; // Keep in pending
    });

    executableOrders.forEach((order) => this.executeOrder(order));
  }

  private executeOrder(order: Order) {
    const { ticker, shares, side } = order;
    const price = useStore.getState().stocks.find((s: Stock) => s.ticker === ticker)?.price;

    if (price === undefined) {
      useStore.getState().logMessage(`Could not execute order for ${ticker}: Price not available.`);
      return;
    }

    useStore.getState().executeTrade({
      ticker,
      shares,
      price,
      side,
    });

    // Update order status
    const updatedOrder = { ...order, status: 'executed' as const, price };
    useStore.getState().addOrder(updatedOrder); // This will overwrite the pending order if it exists with the same id, or add a new one for market orders.

    useStore.getState().logMessage(
      `${side.toUpperCase()} ${shares} ${ticker} @ $${price.toFixed(2)}`
    );
  }

  public getPendingOrders(): Order[] {
    return this.pendingOrders;
  }

  public stop() {
    this.unsubscribe();
  }
}

export const orderMatchingEngine = new OrderMatchingEngine();

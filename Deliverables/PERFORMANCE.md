# Performance Analysis

The application is designed to handle a 1-second price update interval without compromising UI responsiveness. Several strategies were employed to achieve this.

## 1. Centralized State Management

-   All ticker data is held in a single state variable in the root `App` component (`const [tickers, setTickers] = useState<Ticker[]>([])`).
-   The `mockPriceEngine` updates this single state via a callback (`setTickers`).
-   This ensures a single, predictable flow of data. When the `tickers` state updates, React efficiently re-renders only the components that depend on it.

## 2. Memoization and Callbacks

-   **`useCallback`**: Functions like `handleTrade` and `checkLimitOrders` are wrapped in `useCallback`. This memoizes the functions, so they are not recreated on every render of the `App` component. This is important because these functions are passed down as props to child components, and preventing their recreation avoids unnecessary re-renders of those children.

## 3. Targeted Re-renders

-   React's reconciliation algorithm is highly optimized. When `setTickers` is called, React compares the new `tickers` array with the old one.
-   Only the components whose props have actually changed will be re-rendered.
    -   For example, in the `Watchlist` component, if only the price of 'BTC' changes, only the row corresponding to 'BTC' will be updated in the DOM, not the entire list.
    -   The `Chart` component only re-renders its SVG path when the `history` array of the *selected* ticker changes. Other component updates do not affect it.

## 4. Efficient Data Structures

-   The price `history` for each ticker is capped at the last 100 data points (`history: newHistory.slice(-100)`). This prevents the history array from growing indefinitely, which would consume more memory and slow down the chart rendering over time.

## 5. Offloading Logic from the Render Path

-   The price generation logic is in `mockPriceEngine.ts`, completely separate from the React components. It runs in the background using `setInterval`.
-   The logic for checking limit orders (`checkLimitOrders`) is also designed to be efficient, quickly iterating through the orders and current prices.

By combining these techniques, the application can handle frequent updates smoothly. The UI remains responsive because the state updates are managed efficiently, and React's rendering engine minimizes the actual DOM changes required.

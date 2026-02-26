# Architecture

## Chart Rendering Logic

The chart rendering is handled by the `Chart.tsx` component. It takes an array of historical prices for a given stock and visualizes it as a line chart using SVG.

Here's a breakdown of the logic:

1.  **SVG Canvas**: The component uses an SVG element as a canvas to draw the chart. A `ref` is used to get direct access to the SVG DOM element.

2.  **Data Points**: The `ticker.history` array, which contains objects with a `time` and `price`, is the source of data for the chart.

3.  **Scaling**:
    *   The **X-axis** represents time. The `xScale` function maps the index of a data point in the `history` array to a horizontal position on the SVG canvas. It distributes the points evenly across the width of the chart.
    *   The **Y-axis** represents the price. The `yScale` function maps a price value to a vertical position. It calculates the minimum and maximum prices in the current history to scale the chart appropriately, ensuring the line fits within the component's height.

4.  **Path Generation**:
    *   An SVG `<path>` element is used to draw the line.
    *   The `d` attribute of the path is constructed by iterating through the price history.
    *   For each data point, the `xScale` and `yScale` functions are used to calculate the `(x, y)` coordinates.
    *   The first point uses the "Move To" (`M`) command, and subsequent points use the "Line To" (`L`) command to create a continuous line.

5.  **Rendering**: The `useEffect` hook in React is used to update the path's `d` attribute whenever the `ticker.history` prop changes. This ensures the chart re-renders with new data.

## Mock Price Engine

The `mockPriceEngine.ts` utility simulates a live feed of stock prices.

1.  **Singleton Nature**: The engine is designed to be a single source of truth for price data. The `tickers` array is a module-level variable, meaning there's only one instance of it.

2.  **Initialization**: It starts with an initial set of tickers (`BTC`, `ETH`, `SOL`) with a starting price.

3.  **Price Updates**:
    *   The `startMockPriceEngine` function sets up an interval that runs every second (`setInterval(..., 1000)`).
    *   In each interval, the `updatePrice` function is called for each ticker.
    *   `updatePrice` calculates a new price by applying a small, random percentage change to the current price. This simulates market volatility.
    *   It also updates the price `history` for the ticker, keeping the last 100 data points.

4.  **Data Consistency with Callbacks**:
    *   To ensure that all components receive the same, consistent "live" data, the `startMockPriceEngine` function accepts a `callback` function.
    *   After the prices are updated in the interval, this callback is invoked with the new, updated array of tickers.
    *   In `App.tsx`, the main state for the tickers is held. The callback passed to the engine is the state setter function (`setTickers`).
    *   This way, whenever the engine generates new prices, it directly updates the central state of the application, and all components that depend on that state (Watchlist, Terminal, etc.) re-render with the exact same data.

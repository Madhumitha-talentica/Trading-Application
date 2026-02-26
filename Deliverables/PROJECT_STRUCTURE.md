# Project Structure

This document outlines the structure of the trading application's source code.

- **`public/`**: Contains static assets that are publicly accessible, such as `index.html`.
- **`src/`**: The main source code directory.
  - **`assets/`**: Contains static assets like images and icons used within the application.
  - **`components/`**: Contains the main React components of the application.
    - **`Portfolio/`**: The component responsible for displaying the user's current holdings and their value.
    - **`Terminal/`**: This is the core of the trading interface.
      - **`Chart.tsx`**: Renders the price chart for the selected stock.
      - **`Terminal.tsx`**: The main component for the terminal, which includes the chart and trade execution components.
      - **`TradeExecution.tsx`**: Handles the logic for placing buy and sell orders.
    - **`Watchlist/`**: Displays a list of stocks that the user is monitoring.
  - **`utils/`**: Contains utility functions and modules.
    - **`mockPriceEngine.ts`**: A mock engine that simulates real-time price updates for stocks.
  - **`App.tsx`**: The root component of the application.
  - **`main.tsx`**: The entry point of the application.
  - **`types.ts`**: Contains TypeScript type definitions used throughout the application.
- **`Deliverables/`**: Contains documentation files related to the project.
- **`eslint.config.js`**: ESLint configuration file.
- **`jest.config.cjs`**: Jest configuration file for testing.
- **`package.json`**: Defines project metadata and dependencies.
- **`tsconfig.json`**: TypeScript compiler configuration.
- **`vite.config.ts`**: Vite configuration file.

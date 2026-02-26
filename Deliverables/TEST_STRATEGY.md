# Test Strategy for Limit Orders

The "Limit Order" feature is a critical part of the trading application. The logic for triggering these orders resides in the `App` component, specifically within the `checkLimitOrders` function. This function is called every time the ticker prices are updated.

## Manual Testing Strategy

Given the real-time nature of the application, manual testing was the primary method for verifying the limit order logic. Here is the step-by-step process that was followed:

### Test Case 1: Buy Limit Order

1.  **Setup**:
    *   Select a stock, for example, 'BTC', with a current price of around 50,000.
    *   In the "Trade Execution" panel, set the type to "Buy".
    *   Enter an amount (e.g., 0.1).
    *   Set a "Trigger Price" that is *below* the current market price (e.g., 49,990).

2.  **Action**:
    *   Click the "Set Limit Order" button.
    *   Confirm that the order appears in the "Limit Orders" list.

3.  **Verification**:
    *   Wait for the `mockPriceEngine` to update the prices.
    *   Observe the price of 'BTC'.
    *   When the price of 'BTC' drops to or below the trigger price (49,990), the following should happen automatically:
        *   The limit order is removed from the "Limit Orders" list.
        *   The user's balance decreases by the executed amount (0.1 \* 49,990).
        *   The user's 'BTC' holding increases by 0.1.
        *   A new trade appears in the "Trade History".

### Test Case 2: Sell Limit Order

1.  **Setup**:
    *   Ensure you have a holding of a particular stock, e.g., 'ETH'.
    *   Select 'ETH', with a current price of around 3,000.
    *   Set the type to "Sell".
    *   Enter an amount to sell (e.g., 0.5).
    *   Set a "Trigger Price" that is *above* the current market price (e.g., 3,010).

2.  **Action**:
    *   Click "Set Limit Order".
    *   Confirm the order is listed.

3.  **Verification**:
    *   Wait for the price of 'ETH' to fluctuate.
    *   When the price rises to or above the trigger price (3,010):
        *   The order is removed from the list.
        *   The user's balance increases.
        *   The 'ETH' holding decreases.
        *   The trade is logged in the history.

### Test Case 3: Order Not Triggered

1.  **Setup**:
    *   Set a buy limit order with a price significantly lower than the current price.
    *   Set a sell limit order with a price significantly higher.

2.  **Verification**:
    *   Observe the application for several minutes.
    *   Confirm that as long as the market price does not cross the trigger price, the limit orders remain pending in the "Limit Orders" list and are not executed.

This manual, scenario-based testing approach allowed for direct observation of the system's behavior under the conditions it was designed for, ensuring the logic was implemented correctly.

# Senior Backend Developer Assessment: Inventory Sync

## Scenario
You are maintaining a legacy Node.js service responsible for synchronizing inventory levels across multiple 3rd-party marketplaces (Amazon, Shopify, eBay).

When our local warehouse stock changes, we call the `onStockChange` function to update all external platforms.

## The Problem
The current implementation in `inventorySync.js` is causing operational issues:
1.  **Latency**: Amazon's API is currently very slow (taking ~4 seconds), which delays updates to Shopify and eBay.
2.  **Fragility**: If eBay throws an error (which it often does), the entire process aborts, and we are unsure if other marketplaces were updated.
3.  **Maintainability**: We plan to add 5 more marketplaces next month, and the current hardcoded approach is not scalable.

## Your Task
Refactor `inventorySync.js` to be **resilient**, **performant**, and **extensible**.

### Requirements
1.  **Parallel Execution**: Updates to different marketplaces should happen concurrently. One slow API should not block others.
2.  **Error Isolation**: If one marketplace fails, others should still succeed. We need to know *which* ones failed.
3.  **Extensibility**: Refactor the code so that adding a new marketplace (e.g., Etsy) is easy and follows the Open/Closed principle (e.g., using an Adapter pattern).
4.  **Resilience**: Implement a timeout mechanism. If an API takes longer than 2 seconds, it should be treated as a failure (or retried).

### Getting Started
1.  Examine the "dirty" code in `inventorySync.js`.
2.  Run it to see the current behavior:
    ```bash
    node inventorySync.js
    ```
3.  Refactor the code to meet the requirements above. You may create new files/classes as needed.

### Evaluation Criteria
*   Use of modern JavaScript/Node.js features (Promises, async/await).
*   Proper error handling and logging.
*   Code structure and design patterns.

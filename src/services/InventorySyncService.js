const EventEmitter = require('events');

class InventorySyncService {
  constructor(adapters, logger) {
    this.adapters = adapters; // Array of Marketplace Adapters
    this.logger = logger;
    this.events = new EventEmitter();
  }

  async syncAll(productId, newStock) {
    this.logger.info(`Starting sync for ${productId} (Stock: ${newStock})`);

    // 1. Parallel Execution with allSettled
    // Unlike Promise.all, this doesn't short-circuit if one fails.
    const results = await Promise.allSettled(
      this.adapters.map(adapter => 
        this.syncWithRetry(adapter, productId, newStock)
      )
    );

    // 2. Post-Sync Analysis
    results.forEach((result, index) => {
      const adapter = this.adapters[index];
      if (result.status === 'rejected') {
        this.logger.error(`Sync failed for ${adapter.name}`, result.reason);
        // Trigger a "Recovery" event or alert
        this.events.emit('sync.failed', { 
          marketplace: adapter.name, 
          productId, 
          error: result.reason 
        });
      } else {
        this.logger.info(`Sync success for ${adapter.name}`);
        this.events.emit('sync.success', {
            marketplace: adapter.name,
            productId
        });
      }
    });
    
    return results;
  }

  async syncWithRetry(adapter, productId, newStock, attempt = 1) {
    try {
      // 3. Resilience: Enforce a timeout for every external call
      // We race the adapter update against a timeout promise
      return await Promise.race([
        adapter.updateStock(productId, newStock),
        new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT')), 3000))
      ]);
    } catch (err) {
      if (attempt < 3 && this.isRetryable(err)) {
        this.logger.warn(`Retrying ${adapter.name} (Attempt ${attempt + 1}) due to: ${err.message}`);
        // Exponential backoff could be added here, e.g., await new Promise(r => setTimeout(r, 1000 * attempt));
        return this.syncWithRetry(adapter, productId, newStock, attempt + 1);
      }
      throw err;
    }
  }

  isRetryable(err) {
    // 4. Intelligence: Only retry network blips, not "Product Not Found" (404)
    // Assuming err.status or err.message can tell us this.
    // For this demo, we'll assume TIMEOUT and 5xx are retryable.
    const isTimeout = err.message === 'TIMEOUT';
    const isServerError = err.status && err.status >= 500;
    return isTimeout || isServerError;
  }
}

module.exports = InventorySyncService;

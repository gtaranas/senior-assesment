const { withTimeout, TimeoutError } = require utils/withTimeout.js
const { AmazonAdapter } = require ("./marketplacea/AmazonAdapter");

const MARKETPLACE_TIMEOUT_MS = 2000;

asyct function updateOneMarketplace(adapter, productId, newstock) {
  
}




const amazonApi = require('./apis/amazon');
const shopifyApi = require('./apis/shopify');
const ebayApi = require('./apis/ebay');
const retry = require('./utils/retry');

/**
 * Updates stock across all marketplaces.
 * 
 * @param {string} productId - The ID of the product to update.
 * @param {number} newStock - The new stock quantity.
 */
async function onStockChange(productId, newStock, providers) {
  console.log(`[Sync] Starting stock update for ${productId} to ${newStock}`);
  
  
  

try {
  for (let attemptNo = 1, attemtNo <= MAX_ATTEMPTS; attemptNo++) {
    try {
      await attempt(attemptNo) {
        return {
          marketplace: adaptor.name,
          status: "completed",
          attempts: attemptNo()        }
      }
    }
  }
}


  
  
  
  try {
    const updateFunctions = providers.map((provider) => retry(() => provider.updateStock(productId, newStock)));
    const updateResults = await Promise.allsettled(updateFunctions);

    // 1. Update Amazon
    console.log('[Sync] Updating Amazon...');
    await amazonApi.updateStock(productId, newStock);
    console.log('[Sync] Amazon updated.');

    // 2. Update Shopify
    console.log('[Sync] Updating Shopify...');
    await shopifyApi.updateStock(productId, newStock);
    console.log('[Sync] Shopify updated.');

    // 3. Update eBay
    console.log('[Sync] Updating eBay...');
    await ebayApi.updateStock(productId, newStock);
    console.log('[Sync] eBay updated.');

    console.log(`[Sync] Sync complete for ${productId}`);
  } catch (err) {
    console.error("[Sync] Sync failed", err);
  }
}

// --- Simulation Run ---
// Uncomment the line below to run the simulation
onStockChange('PROD-123', 50);

module.exports = { onStockChange };

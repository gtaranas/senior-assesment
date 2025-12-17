const InventorySyncService = require('./src/services/InventorySyncService');
const AmazonAdapter = require('./src/adapters/AmazonAdapter');
const ShopifyAdapter = require('./src/adapters/ShopifyAdapter');
const EbayAdapter = require('./src/adapters/EbayAdapter');
const Logger = require('./src/utils/Logger');

async function main() {
    const logger = new Logger();
    
    // Initialize Adapters
    const adapters = [
        new AmazonAdapter(),
        new ShopifyAdapter(),
        new EbayAdapter()
    ];

    // Initialize Service
    const syncService = new InventorySyncService(adapters, logger);

    // Listen for events
    syncService.events.on('sync.failed', (data) => {
        console.log(`>>> ALERT: Sync failed for ${data.marketplace} on product ${data.productId}. Reason: ${data.error}`);
    });

    syncService.events.on('sync.success', (data) => {
        console.log(`>>> SUCCESS: Sync succeeded for ${data.marketplace}`);
    });

    // Run Sync
    const productId = 'PROD-123';
    const newStock = 50;

    console.log('--- Starting Sync Process ---');
    await syncService.syncAll(productId, newStock);
    console.log('--- Sync Process Finished ---');
}

/**
 * SCALABILITY NOTE:
 * In a production environment with 10,000 products, calling syncAll() directly 
 * for every update would overwhelm the server and the external APIs.
 * 
 * Recommended Architecture:
 * 1. Use a Distributed Job Queue (e.g., BullMQ, RabbitMQ).
 * 2. Producer: When stock changes, push a job { productId, newStock } to the queue.
 * 3. Consumer: Worker threads process jobs one by one (or with limited concurrency).
 * 4. Rate Limiting: Use the queue's rate limiting features to respect API limits (e.g., 5 req/sec).
 */

main().catch(err => console.error(err));

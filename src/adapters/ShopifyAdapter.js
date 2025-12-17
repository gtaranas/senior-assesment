const MarketplaceAdapter = require('./MarketplaceAdapter');

class ShopifyAdapter extends MarketplaceAdapter {
    constructor() {
        super('Shopify');
        this.attempts = 0;
    }

    async updateStock(productId, newStock) {
        this.attempts++;
        console.log(`[Shopify] Connecting... (Call #${this.attempts})`);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Fail on the first 2 attempts with a 503 (Service Unavailable)
        if (this.attempts <= 2) {
            console.log(`[Shopify] Failed with 503`);
            const error = new Error('Service Unavailable');
            error.status = 503;
            throw error;
        }

        console.log(`[Shopify] Updated stock for ${productId} to ${newStock}`);
        return { success: true, platform: 'Shopify' };
    }
}

module.exports = ShopifyAdapter;

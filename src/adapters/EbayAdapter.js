const MarketplaceAdapter = require('./MarketplaceAdapter');

class EbayAdapter extends MarketplaceAdapter {
    constructor() {
        super('eBay');
    }

    async updateStock(productId, newStock) {
        console.log(`[eBay] Connecting...`);
        
        // Simulate long delay (hang) - 4 seconds, which is > 3s timeout
        await new Promise(resolve => setTimeout(resolve, 4000));

        console.log(`[eBay] Updated stock for ${productId} to ${newStock}`);
        return { success: true, platform: 'eBay' };
    }
}

module.exports = EbayAdapter;

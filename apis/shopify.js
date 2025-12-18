const Marketplace = require('../types/marketplace'); 


class Shopify extends Marketplace {
    async updateStock(productId, stock) {
        // Simulate a fast API response
        return new Promise(resolve => {
            setTimeout(() => {
                console.log(`   -> Shopify API responded.`);
                resolve(true);
            }, 200);
        });
    }
};

module.exports = Shopify;
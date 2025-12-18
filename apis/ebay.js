const Marketplace = require('../types/marketplace'); 

class Ebay extends Marketplace {
    async updateStock(productId, stock) {
        // Simulate an API failure (500 Error)
        // In the dirty implementation, this crashes the whole sync if not handled properly
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log(`   -> eBay API failed (500).`);
                reject(new Error('eBay API Error: 500 Internal Server Error'));
            }, 1000);
        });
    }
}

module.exports = Ebay;

module.exports = {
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

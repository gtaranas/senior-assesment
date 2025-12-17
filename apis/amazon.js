module.exports = {
    async updateStock(productId, stock) {
        // Simulate a slow API response (4 seconds)
        // This blocks the entire process in the dirty implementation
        return new Promise(resolve => {
            setTimeout(() => {
                console.log(`   -> Amazon API responded.`);
                resolve(true);
            }, 4000);
        });
    }
};

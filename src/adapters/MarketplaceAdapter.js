class MarketplaceAdapter {
    constructor(name) {
        this.name = name;
    }

    async updateStock(productId, newStock) {
        throw new Error("Method 'updateStock' must be implemented.");
    }
}

module.exports = MarketplaceAdapter;

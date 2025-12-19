class BaseMarketAdaptor {
constructor(name) {
    this.name = name;
}

async updateStock(productId, newStock) {
    throw new Error ("updateStock not implamented") 
}




}

module.export = { BaseMarketAdaptor };
class Product {
  constructor(id, description, price, quantity = 0, createdAt = new Date()) {
    this.id = id;
    this.description = description;
    this.price = price;
    this.quantity = quantity;
    this.createdAt = createdAt;
  }

}
  
module.exports = Product;
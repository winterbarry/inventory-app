class Item {
  constructor(id, name, quantity, price, category_id) {
    this.id = id;
    this.name = name;
    this.quantity = quantity;
    this.price = price;
    this.category_id = category_id;
  }
}

module.exports = Item;

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../../data.json');

class Database {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(content);
      }
    } catch (error) {
      console.error('Erro ao carregar banco de dados:', error.message);
    }

    return {
      products: [],
      orders: [],
      nextOrderId: 1,
      nextProductId: 1
    };
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Erro ao salvar banco de dados:', error.message);
      throw error;
    }
  }

  getProducts() {
    return this.data.products;
  }

  getProductById(id) {
    return this.data.products.find(p => p.id === id);
  }

  createProduct(name, price) {
    const id = this.data.nextProductId++;
    const product = { id, name, price, createdAt: new Date().toISOString() };
    this.data.products.push(product);
    this.save();
    return product;
  }

  getOrders() {
    return this.data.orders;
  }

  getOrderById(id) {
    return this.data.orders.find(o => o.id === id);
  }

  createOrder() {
    const id = this.data.nextOrderId++;
    const order = {
      id,
      status: 'ABERTO',
      items: [],
      total: 0,
      createdAt: new Date().toISOString()
    };
    this.data.orders.push(order);
    this.save();
    return order;
  }

  updateOrder(id, updates) {
    const order = this.getOrderById(id);
    if (!order) return null;

    Object.assign(order, updates);
    this.save();
    return order;
  }

  deleteAllData() {
    this.data = {
      products: [],
      orders: [],
      nextOrderId: 1,
      nextProductId: 1
    };
    this.save();
  }
}

module.exports = new Database();

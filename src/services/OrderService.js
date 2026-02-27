const database = require('../models/database');
const ProductService = require('./ProductService');

class OrderService {
  /**
   * Obtém todos os pedidos
   * Critério de Desempenho: Implementar índices para busca rápida
   */
  getAllOrders() {
    return database.getOrders();
  }

  /**
   * Obtém um pedido por ID
   * @param {number} id - ID do pedido
   * @returns {Object|null} Pedido ou null
   */
  getOrderById(id) {
    return database.getOrderById(id);
  }

  /**
   * Cria um novo pedido
   * @returns {Object} Novo pedido com status ABERTO
   */
  createOrder() {
    return database.createOrder();
  }

  /**
   * Adiciona item ao pedido (REGRA DE NEGÓCIO)
   * - Pedido deve estar ABERTO
   * - Quantidade deve ser > 0
   * - Produto deve existir
   * @param {number} orderId - ID do pedido
   * @param {number} productId - ID do produto
   * @param {number} quantity - Quantidade (> 0)
   * @returns {Object} Pedido atualizado
   * @throws {Error} Se regras forem violadas
   */
  addItemToOrder(orderId, productId, quantity) {
    const order = database.getOrderById(orderId);
    
    // Validação: pedido existe
    if (!order) {
      throw new Error('Pedido não encontrado');
    }

    // Validação de negócio: pedido deve estar ABERTO
    if (order.status !== 'ABERTO') {
      throw new Error('Pedido finalizado é imutável. Não é possível adicionar itens');
    }

    // Validação de negócio: quantidade > 0
    if (quantity <= 0) {
      throw new Error('Quantidade deve ser maior que zero');
    }

    // Validação de negócio: produto deve existir
    const product = ProductService.getProductById(productId);
    if (!product) {
      throw new Error('Produto não encontrado');
    }

    // Adiciona ou atualiza item no pedido
    const existingItem = order.items.find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      order.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity
      });
    }

    // Recalcula total
    this.calculateTotal(order);
    database.updateOrder(orderId, order);
    
    return order;
  }

  /**
   * Finaliza um pedido (REGRA DE NEGÓCIO)
   * - Pedido fica imutável após finalizado
   * @param {number} orderId - ID do pedido
   * @returns {Object} Pedido finalizado
   * @throws {Error} Se pedido não existe
   */
  finalizeOrder(orderId) {
    const order = database.getOrderById(orderId);
    
    if (!order) {
      throw new Error('Pedido não encontrado');
    }

    order.status = 'FINALIZADO';
    order.finalizedAt = new Date().toISOString();
    database.updateOrder(orderId, order);
    
    return order;
  }

  /**
   * Calcula o total do pedido
   * Fórmula: soma(preço × quantidade)
   * @param {Object} order - Objeto do pedido
   */
  calculateTotal(order) {
    order.total = order.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
    
    // Arredonda para 2 casas decimais
    order.total = Math.round(order.total * 100) / 100;
  }

  /**
   * Remove um item do pedido
   * @param {number} orderId - ID do pedido
   * @param {number} productId - ID do produto
   * @returns {Object} Pedido atualizado
   * @throws {Error} Se pedido não está ABERTO
   */
  removeItemFromOrder(orderId, productId) {
    const order = database.getOrderById(orderId);
    
    if (!order) {
      throw new Error('Pedido não encontrado');
    }

    if (order.status !== 'ABERTO') {
      throw new Error('Pedido finalizado é imutável. Não é possível remover itens');
    }

    order.items = order.items.filter(item => item.productId !== productId);
    this.calculateTotal(order);
    database.updateOrder(orderId, order);
    
    return order;
  }
}

module.exports = new OrderService();

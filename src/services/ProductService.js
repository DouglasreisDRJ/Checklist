const database = require('../models/database');

class ProductService {
  /**
   * Obtém todos os produtos
   * Critério de Desempenho: Operação O(1) em memória
   */
  getAllProducts() {
    return database.getProducts();
  }

  /**
   * Obtém um produto por ID
   * @param {number} id - ID do produto
   * @returns {Object|null} Produto ou null se não encontrado
   */
  getProductById(id) {
    return database.getProductById(id);
  }

  /**
   * Cria um novo produto com validações de negócio
   * @param {string} name - Nome do produto
   * @param {number} price - Preço do produto (não pode ser negativo)
   * @returns {Object} Produto criado
   * @throws {Error} Se preço for negativo
   */
  createProduct(name, price) {
    // Validação de negócio: preço não negativo
    if (price < 0) {
      throw new Error('Preço não pode ser negativo');
    }

    return database.createProduct(name, price);
  }

  /**
   * Verifica se um produto existe
   * @param {number} id - ID do produto
   * @returns {boolean}
   */
  productExists(id) {
    return !!database.getProductById(id);
  }
}

module.exports = new ProductService();

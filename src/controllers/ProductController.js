const ProductService = require('../services/ProductService');

class ProductController {
  /**
   * GET /produtos - Lista todos os produtos
   * Critério de Desempenho: Deve ser < 300ms
   */
  getAllProducts(req, res) {
    try {
      const products = ProductService.getAllProducts();
      res.json({
        success: true,
        data: products,
        count: products.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar produtos'
      });
    }
  }

  /**
   * GET /produtos/:id - Obtém um produto específico
   */
  getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = ProductService.getProductById(Number(id));

      if (!product) {
        return res.status(404).json({
          success: false,
          error: 'Produto não encontrado'
        });
      }

      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar produto'
      });
    }
  }

  /**
   * POST /produtos - Cria um novo produto
   * Validação: Nome e Preço (preço >= 0)
   */
  createProduct(req, res) {
    try {
      const { name, price } = req.body;

      // Adiciona validação de negócio também no controller
      if (price < 0) {
        return res.status(400).json({
          success: false,
          error: 'Preço não pode ser negativo'
        });
      }

      const product = ProductService.createProduct(name, price);

      res.status(201).json({
        success: true,
        data: product,
        message: 'Produto criado com sucesso'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message || 'Erro ao criar produto'
      });
    }
  }
}

module.exports = new ProductController();

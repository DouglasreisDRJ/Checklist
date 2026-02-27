const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const { validateProductInput } = require('../middleware/validation');

// GET /produtos - Lista todos os produtos
router.get('/', ProductController.getAllProducts.bind(ProductController));

// GET /produtos/:id - Obtém um produto específico
router.get('/:id', ProductController.getProductById.bind(ProductController));

// POST /produtos - Cria um novo produto
router.post('/', validateProductInput, ProductController.createProduct.bind(ProductController));

module.exports = router;

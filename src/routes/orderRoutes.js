const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const { validateOrderItemInput } = require('../middleware/validation');

// GET /pedidos - Lista todos os pedidos
router.get('/', OrderController.getAllOrders.bind(OrderController));

// GET /pedidos/:id - Obtém um pedido específico
router.get('/:id', OrderController.getOrderById.bind(OrderController));

// POST /pedidos - Cria um novo pedido
router.post('/', OrderController.createOrder.bind(OrderController));

// POST /pedidos/:id/itens - Adiciona item ao pedido
router.post('/:id/itens', validateOrderItemInput, OrderController.addItemToOrder.bind(OrderController));

// DELETE /pedidos/:id/itens/:productId - Remove item do pedido
router.delete('/:id/itens/:productId', OrderController.removeItemFromOrder.bind(OrderController));

// PATCH /pedidos/:id/finalizar - Finaliza o pedido
router.patch('/:id/finalizar', OrderController.finalizeOrder.bind(OrderController));

module.exports = router;

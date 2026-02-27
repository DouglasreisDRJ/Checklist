const OrderService = require('../services/OrderService');

class OrderController {
  /**
   * GET /pedidos - Lista todos os pedidos
   * Critério de Desempenho: Deve ser < 300ms
   */
  getAllOrders(req, res) {
    try {
      const orders = OrderService.getAllOrders();
      res.json({
        success: true,
        data: orders,
        count: orders.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar pedidos'
      });
    }
  }

  /**
   * GET /pedidos/:id - Obtém um pedido específico
   */
  getOrderById(req, res) {
    try {
      const { id } = req.params;
      const order = OrderService.getOrderById(Number(id));

      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Pedido não encontrado'
        });
      }

      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar pedido'
      });
    }
  }

  /**
   * POST /pedidos - Cria um novo pedido
   * Retorna pedido com status ABERTO
   */
  createOrder(req, res) {
    try {
      const order = OrderService.createOrder();

      res.status(201).json({
        success: true,
        data: order,
        message: 'Pedido criado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao criar pedido'
      });
    }
  }

  /**
   * POST /pedidos/:id/itens - Adiciona item ao pedido
   * Validações:
   * - Pedido deve estar ABERTO
   * - Quantidade > 0
   * - Produto deve existir
   */
  addItemToOrder(req, res) {
    try {
      const { id } = req.params;
      const { productId, quantity } = req.body;

      // Validação adicional: quantidade > 0
      if (quantity <= 0) {
        return res.status(400).json({
          success: false,
          error: 'Quantidade deve ser maior que zero'
        });
      }

      const order = OrderService.addItemToOrder(
        Number(id),
        Number(productId),
        Number(quantity)
      );

      res.status(201).json({
        success: true,
        data: order,
        message: 'Item adicionado ao pedido com sucesso'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message || 'Erro ao adicionar item'
      });
    }
  }

  /**
   * DELETE /pedidos/:id/itens/:productId - Remove item do pedido
   */
  removeItemFromOrder(req, res) {
    try {
      const { id, productId } = req.params;

      const order = OrderService.removeItemFromOrder(
        Number(id),
        Number(productId)
      );

      res.json({
        success: true,
        data: order,
        message: 'Item removido do pedido com sucesso'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message || 'Erro ao remover item'
      });
    }
  }

  /**
   * PATCH /pedidos/:id/finalizar - Finaliza o pedido
   * Pedido finalizado é imutável
   */
  finalizeOrder(req, res) {
    try {
      const { id } = req.params;

      const order = OrderService.finalizeOrder(Number(id));

      res.json({
        success: true,
        data: order,
        message: 'Pedido finalizado com sucesso'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message || 'Erro ao finalizar pedido'
      });
    }
  }
}

module.exports = new OrderController();

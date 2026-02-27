// Middleware de validação de entrada

function validateProductInput(req, res, next) {
  const { name, price } = req.body;

  // Validação de presença
  if (!name || price === undefined) {
    return res.status(400).json({
      success: false,
      error: 'Nome e preço são obrigatórios'
    });
  }

  // Validação de tipo
  if (typeof name !== 'string' || typeof price !== 'number') {
    return res.status(400).json({
      success: false,
      error: 'Nome deve ser texto e preço deve ser número'
    });
  }

  // Validação de preço negativo
  if (price < 0) {
    return res.status(400).json({
      success: false,
      error: 'Preço não pode ser negativo'
    });
  }

  // Validação de nome vazio
  if (name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Nome do produto não pode estar vazio'
    });
  }

  next();
}

function validateOrderItemInput(req, res, next) {
  const { productId, quantity } = req.body;

  // Validação de presença
  if (productId === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'ID do produto e quantidade são obrigatórios'
    });
  }

  // Validação de tipos
  if (typeof productId !== 'number' || typeof quantity !== 'number') {
    return res.status(400).json({
      error: 'ID do produto e quantidade devem ser números'
    });
  }

  next();
}

module.exports = {
  validateProductInput,
  validateOrderItemInput
};

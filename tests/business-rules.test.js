/**
 * Testes de Regra de Negócio (3 testes obrigatórios)
 * 1. Produto com preço negativo não pode ser criado
 * 2. Pedido finalizado é imutável
 * 3. Quantidade <= 0 não é permitida
 */

const ProductService = require('../src/services/ProductService');
const OrderService = require('../src/services/OrderService');
const database = require('../src/models/database');

describe('Regras de Negócio', () => {
  beforeEach(() => {
    // Limpa o banco antes de cada teste
    database.deleteAllData();
  });

  test('1. Produto não pode ter preço negativo', () => {
    expect(() => {
      ProductService.createProduct('Produto Inválido', -10);
    }).toThrow('Preço não pode ser negativo');
  });

  test('2. Pedido finalizado é imutável - não aceita novos itens', () => {
    // Setup: cria produto e pedido
    const product = ProductService.createProduct('Notebook', 2500);
    const order = OrderService.createOrder();

    // Adiciona item enquanto está ABERTO
    OrderService.addItemToOrder(order.id, product.id, 1);
    expect(order.status).toBe('ABERTO');

    // Finaliza o pedido
    OrderService.finalizeOrder(order.id);
    const finalizedOrder = OrderService.getOrderById(order.id);
    expect(finalizedOrder.status).toBe('FINALIZADO');

    // Tenta adicionar item após finalizado
    expect(() => {
      OrderService.addItemToOrder(order.id, product.id, 1);
    }).toThrow('Pedido finalizado é imutável. Não é possível adicionar itens');
  });

  test('3. Quantidade <= 0 não é permitida ao adicionar item', () => {
    // Setup
    const product = ProductService.createProduct('Mouse', 50);
    const order = OrderService.createOrder();

    // Tenta adicionar com quantidade negativa
    expect(() => {
      OrderService.addItemToOrder(order.id, product.id, -5);
    }).toThrow('Quantidade deve ser maior que zero');

    // Tenta adicionar com quantidade zero
    expect(() => {
      OrderService.addItemToOrder(order.id, product.id, 0);
    }).toThrow('Quantidade deve ser maior que zero');
  });

  test('4. Não permitir produtos inexistentes', () => {
    const order = OrderService.createOrder();

    // Tenta adicionar produto que não existe
    expect(() => {
      OrderService.addItemToOrder(order.id, 999, 1);
    }).toThrow('Produto não encontrado');
  });

  test('5. Cálculo do Total = soma(preço × quantidade)', () => {
    // Setup: cria produtos
    const prod1 = ProductService.createProduct('Produto A', 100);
    const prod2 = ProductService.createProduct('Produto B', 50);

    // Cria pedido e adiciona itens
    const order = OrderService.createOrder();
    OrderService.addItemToOrder(order.id, prod1.id, 2); // 100 * 2 = 200
    OrderService.addItemToOrder(order.id, prod2.id, 3); // 50 * 3 = 150

    const updatedOrder = OrderService.getOrderById(order.id);

    // Total esperado: 200 + 150 = 350
    expect(updatedOrder.total).toBe(350);
  });
});

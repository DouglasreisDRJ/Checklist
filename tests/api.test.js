/**
 * Testes de API (2 testes obrigatórios)
 * 1. GET /produtos deve retornar lista com < 300ms
 * 2. POST /pedidos/:id/itens com validação
 */

const request = require('supertest');
const app = require('../src/app');
const database = require('../src/models/database');

describe('Testes de API', () => {
  beforeEach(() => {
    database.deleteAllData();
  });

  test('1. GET /api/produtos deve retornar lista com sucesso (< 300ms)', async () => {
    // Setup: cria alguns produtos
    const produto1 = database.createProduct('Produto 1', 100);
    const produto2 = database.createProduct('Produto 2', 200);

    const start = Date.now();
    const response = await request(app).get('/api/produtos');
    const duration = Date.now() - start;

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(2);
    expect(duration).toBeLessThan(300); // Critério de Desempenho
  });

  test('2. POST /api/pedidos/:id/itens com validação de quantidade', async () => {
    // Setup: cria produto e pedido
    const produto = database.createProduct('Notebook', 2500);
    const pedido = database.createOrder();

    // Caso 1: Adicionar com quantidade válida
    let response = await request(app)
      .post(`/api/pedidos/${pedido.id}/itens`)
      .send({
        productId: produto.id,
        quantity: 1
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    // Caso 2: Adicionar com quantidade inválida
    response = await request(app)
      .post(`/api/pedidos/${pedido.id}/itens`)
      .send({
        productId: produto.id,
        quantity: 0
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toContain('maior que zero');
  });

  test('3. POST /api/produtos com validação de preço negativo', async () => {
    const response = await request(app)
      .post('/api/produtos')
      .send({
        name: 'Produto Inválido',
        price: -50
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toContain('negativo');
  });

  test('4. GET /api/pedidos/:id com pedido inexistente retorna 404', async () => {
    const response = await request(app).get('/api/pedidos/999');

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toContain('não encontrado');
  });
});

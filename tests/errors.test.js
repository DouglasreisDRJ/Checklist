/**
 * Testes de Tratamento de Erros (1 teste obrigatório)
 * Validar mensagens de erro claras e comportamento seguro
 */

const request = require('supertest');
const app = require('../src/app');
const database = require('../src/models/database');

describe('Tratamento de Erros e Mensagens', () => {
  beforeEach(() => {
    database.deleteAllData();
  });

  test('1. Mensagens de erro claras em validações de entrada', async () => {
    // Teste 1: Falta de campos obrigatórios
    let response = await request(app)
      .post('/api/produtos')
      .send({
        name: 'Produto'
        // Falta price
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeTruthy();
    expect(response.body.error).toContain('obrigatórios');

    // Teste 2: Tipo de dados inválido
    response = await request(app)
      .post('/api/produtos')
      .send({
        name: 'Produto',
        price: 'não é número'
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('número');

    // Teste 3: Nome vazio
    response = await request(app)
      .post('/api/produtos')
      .send({
        name: '   ',
        price: 100
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('vazio');
  });

  test('2. Erros não expõem informações sensíveis', async () => {
    const response = await request(app).get('/api/rota-inexistente');

    expect(response.status).toBe(404);
    expect(response.body).not.toHaveProperty('stack');
    expect(response.body).not.toHaveProperty('sql');
  });

  test('3. Validação: Não permitir produtos inexistentes', async () => {
    const pedido = database.createOrder();

    const response = await request(app)
      .post(`/api/pedidos/${pedido.id}/itens`)
      .send({
        productId: 9999, // Produto que não existe
        quantity: 1
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('não encontrado');
  });

  test('4. Validação: Pedido finalizado não aceita mudanças', async () => {
    const produto = database.createProduct('Produto', 100);
    const pedido = database.createOrder();

    // Adiciona item
    await request(app)
      .post(`/api/pedidos/${pedido.id}/itens`)
      .send({ productId: produto.id, quantity: 1 });

    // Finaliza pedido
    await request(app).patch(`/api/pedidos/${pedido.id}/finalizar`);

    // Tenta adicionar novo item
    const response = await request(app)
      .post(`/api/pedidos/${pedido.id}/itens`)
      .send({ productId: produto.id, quantity: 1 });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('imutável');
  });
});

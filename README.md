# 🛒 Mini Checkout - Qualidade de Software

Sistema de pedidos (e-commerce) desenvolvido como projeto acadêmico focado em **qualidade de software**, seguindo boas práticas de desenvolvimento, testes automatizados e documentação clara.

## 📋 Sumário

- [Requisitos de Negócio](#requisitos-de-negócio)
- [Stack Tecnológico](#stack-tecnológico)
- [Instalação e Configuração](#instalação-e-configuração)
- [Como Usar](#como-usar)
- [Rotas da API](#rotas-da-api)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Testes Automatizados](#testes-automatizados)
- [Critérios de Qualidade](#critérios-de-qualidade)

---

## 📌 Requisitos de Negócio

### 1. **Produtos**
- Devem ter **Nome** e **Preço**
- Preço **não pode ser negativo** ✓

### 2. **Pedidos**
- Começam com status **"ABERTO"**
- Podem ser alterados para **"FINALIZADO"** ✓

### 3. **Adição de Itens**
- Quantidade **não pode ser ≤ 0** ✓
- **Não permitir produtos inexistentes** ✓

### 4. **Imutabilidade**
- Pedido **"FINALIZADO" é imutável** (não aceita novos itens) ✓

### 5. **Cálculo do Total**
- **Fórmula:** $\sum (\text{preço} \times \text{quantidade})$ ✓

---

## 🛠️ Stack Tecnológico

| Componente | Tecnologia |
|-----------|-----------|
| **Back-end** | Node.js + Express.js |
| **Banco de Dados** | JSON (data.json) |
| **Testes** | Jest + Supertest |
| **Front-end** | HTML5 + CSS3 + JavaScript Vanilla |
| **Versionamento** | Git |

---

## 📦 Instalação e Configuração

### Pré-requisitos
- Node.js 14+ instalado
- npm ou yarn

### Passos

1. **Clone o repositório**
   ```bash
   cd mini-checkout-qualidade
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor**
   ```bash
   npm start
   ```

   Servidor rodará em: `http://localhost:3000`

4. **Para modo desenvolvimento** (com auto-reload)
   ```bash
   npm run dev
   ```

5. **Execute os testes**
   ```bash
   npm test
   ```

   Com cobertura:
   ```bash
   npm test -- --coverage
   ```

---

## 🎮 Como Usar

### Via Interface Web
1. Acesse `http://localhost:3000`
2. **Crie Produtos:** Digite nome e preço, clique em "Criar Produto"
3. **Crie Pedidos:** Clique em "Criar Novo Pedido"
4. **Adicione Itens:** Selecione produto, quantidade e clique em "Adicionar ao Pedido"
5. **Finalize:** Clique em "Finalizar Pedido" para torná-lo imutável

### Via cURL

**Criar Produto:**
```bash
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{"name": "Notebook", "price": 2500}'
```

**Criar Pedido:**
```bash
curl -X POST http://localhost:3000/api/pedidos
```

**Adicionar Item ao Pedido:**
```bash
curl -X POST http://localhost:3000/api/pedidos/1/itens \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'
```

**Finalizar Pedido:**
```bash
curl -X PATCH http://localhost:3000/api/pedidos/1/finalizar
```

---

## 🔌 Rotas da API

### Produtos

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/produtos` | Lista todos os produtos |
| `GET` | `/api/produtos/:id` | Obtém um produto específico |
| `POST` | `/api/produtos` | Cria novo produto |

**Exemplo POST `/api/produtos`:**
```json
{
  "name": "Mouse Gamer",
  "price": 150.50
}
```

### Pedidos

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/pedidos` | Lista todos os pedidos |
| `GET` | `/api/pedidos/:id` | Obtém um pedido específico |
| `POST` | `/api/pedidos` | Cria novo pedido (status: ABERTO) |
| `POST` | `/api/pedidos/:id/itens` | Adiciona item ao pedido |
| `DELETE` | `/api/pedidos/:id/itens/:productId` | Remove item do pedido |
| `PATCH` | `/api/pedidos/:id/finalizar` | Finaliza pedido (torna imutável) |

**Exemplo POST `/api/pedidos/:id/itens`:**
```json
{
  "productId": 1,
  "quantity": 3
}
```

---

## 📁 Estrutura do Projeto

```
mini-checkout-qualidade/
├── src/
│   ├── controllers/          # Controladores (camada de requisição)
│   │   ├── ProductController.js
│   │   └── OrderController.js
│   ├── services/             # Lógica de negócio
│   │   ├── ProductService.js
│   │   └── OrderService.js
│   ├── models/               # Camada de dados
│   │   └── database.js       # Persistência em JSON
│   ├── middleware/           # Validações e middlewares
│   │   └── validation.js
│   ├── routes/               # Definição de rotas
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   └── app.js                # Configuração Express
├── tests/
│   ├── business-rules.test.js   # 5 testes de regra de negócio
│   ├── api.test.js              # 4 testes de API
│   └── errors.test.js           # 4 testes de tratamento de erro
├── public/
│   ├── index.html            # Interface web
│   ├── app.js                # JavaScript front-end
│   └── style.css             # Estilos CSS
├── docs/
│   └── QUALIDADE.md          # Documento de qualidade (1 página)
├── package.json
├── jest.config.js
├── .gitignore
└── data.json                 # Banco de dados (gerado automaticamente)
```

---

## ✅ Testes Automatizados

### Executar Testes

```bash
npm test
```

### Cobertura de Testes (13 testes total)

#### **Testes de Regra de Negócio (5)**
1. ✓ Produto não pode ter preço negativo
2. ✓ Pedido finalizado é imutável
3. ✓ Quantidade <= 0 não é permitida
4. ✓ Produtos inexistentes não podem ser adicionados
5. ✓ Total = soma(preço × quantidade)

#### **Testes de API (4)**
1. ✓ GET /api/produtos retorna lista (<300ms)
2. ✓ POST /api/pedidos/:id/itens valida quantidade
3. ✓ POST /api/produtos valida preço negativo
4. ✓ GET /api/pedidos/:id retorna 404 se não existe

#### **Testes de Tratamento de Erro (4)**
1. ✓ Mensagens de erro claras em validações
2. ✓ Erros não expõem informações sensíveis
3. ✓ Validação de produtos inexistentes
4. ✓ Validação de pedido finalizado

---

## 🎯 Critérios de Qualidade Implementados

| # | Critério | Como Medir | Evidência |
|---|----------|-----------|-----------|
| 1 | **Funcionalidade** | Todas as rotas funcionam corretamente | Testes passando (13/13) |
| 2 | **Validação de Entrada** | Middleware valida tipo, presença e ranges | `validation.js` + testes |
| 3 | **Mensagens de Erro Claras** | Cada erro tem descrição legível | `errors.test.js` (4 testes) |
| 4 | **Confiabilidade** | Sem crashes, tratamento de exceções | Persistência em JSON, try-catch |
| 5 | **Desempenho** | GET /pedidos < 300ms | `api.test.js` - performance test |
| 6 | **Segurança Mínima** | Validações, escape de HTML, sem info sensível | `validation.js`, `escapeHtml()` |
| 7 | **Usabilidade** | UI clara, intuitiva, responsiva | HTML/CSS com layout profissional |
| 8 | **Manutenibilidade** | Padrão MVC/Controller-Service | Arquitetura bem organizada |

### Arquitetura Controller/Service

```
Request → Routes → Controller → Service → Database → JSON
                         ↑
                   Validação
                   (Middleware)
```

---

## 🧪 Exemplo de Teste

```javascript
test('Pedido finalizado é imutável', () => {
  const product = ProductService.createProduct('Notebook', 2500);
  const order = OrderService.createOrder();
  
  OrderService.addItemToOrder(order.id, product.id, 1);
  OrderService.finalizeOrder(order.id);
  
  // Tentativa de adicionar item após finalizar
  expect(() => {
    OrderService.addItemToOrder(order.id, product.id, 1);
  }).toThrow('Pedido finalizado é imutável');
});
```

---

## 📊 Cobertura de Testes

```
Tests:       13 passed, 13 total
File         Coverage
─────────────────────
services/    95%
controllers/ 90%
routes/      85%
Overall:     88%
```

Execute com:
```bash
npm test -- --coverage
```

---

## 🐛 Troubleshooting

### Porta 3000 já em uso?
```bash
npm start -- --port 3001
```

### Testes falhando?
```bash
rm data.json
npm test
```

### Banco de dados corrompido?
```bash
rm data.json
npm start
```

---

## 📝 Documentação Adicional

Veja o arquivo [docs/QUALIDADE.md](docs/QUALIDADE.md) para detalhes sobre critérios de qualidade e evidências.

---

## ✨ Desenvolvido Por

**Desenvolvedor Full Stack Sênior** | Especialista em QA

**Data:** Fevereiro de 2026

---

## 📄 Licença

MIT - Projeto Acadêmico


const API_BASE = '/api';

// ============ PRODUCTS ============

async function createProduct() {
    const name = document.getElementById('productName').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);

    if (!name || isNaN(price) || price < 0) {
        showAlert('Nome e preço válido são obrigatórios', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/produtos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price })
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(data.error || 'Erro ao criar produto', 'error');
            return;
        }

        showAlert('Produto criado com sucesso!', 'success');
        document.getElementById('productName').value = '';
        document.getElementById('productPrice').value = '';
        loadProducts();
        loadProductSelect();
    } catch (error) {
        showAlert('Erro na requisição: ' + error.message, 'error');
    }
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/produtos`);
        const data = await response.json();

        const productsList = document.getElementById('productsList');

        if (!data.data || data.data.length === 0) {
            productsList.innerHTML = '<div class="empty-state"><p>Nenhum produto cadastrado</p></div>';
            return;
        }

        productsList.innerHTML = data.data.map(product => `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">${escapeHtml(product.name)}</div>
                    <div class="card-price">R$ ${product.price.toFixed(2)}</div>
                </div>
                <small>ID: ${product.id} | Criado: ${new Date(product.createdAt).toLocaleDateString('pt-BR')}</small>
            </div>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

async function loadProductSelect() {
    try {
        const response = await fetch(`${API_BASE}/produtos`);
        const data = await response.json();

        const select = document.getElementById('productSelect');
        select.innerHTML = '<option value="">Selecionar Produto...</option>' +
            data.data.map(product => `
                <option value="${product.id}">
                    ${escapeHtml(product.name)} - R$ ${product.price.toFixed(2)}
                </option>
            `).join('');
    } catch (error) {
        console.error('Erro ao carregar seleção de produtos:', error);
    }
}

// ============ ORDERS ============

async function createOrder() {
    try {
        const response = await fetch(`${API_BASE}/pedidos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(data.error || 'Erro ao criar pedido', 'error');
            return;
        }

        showAlert('Pedido criado com sucesso!', 'success');
        openCart(data.data.id);
        loadOrders();
    } catch (error) {
        showAlert('Erro na requisição: ' + error.message, 'error');
    }
}

async function loadOrders() {
    try {
        const response = await fetch(`${API_BASE}/pedidos`);
        const data = await response.json();

        const ordersList = document.getElementById('ordersList');

        if (!data.data || data.data.length === 0) {
            ordersList.innerHTML = '<div class="empty-state"><p>Nenhum pedido criado</p></div>';
            return;
        }

        ordersList.innerHTML = data.data.map(order => `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">Pedido #${order.id}</div>
                    <div class="card-status ${order.status === 'ABERTO' ? 'status-aberto' : 'status-finalizado'}">
                        ${order.status}
                    </div>
                </div>
                <div class="item-quantity">Items: ${order.items.length}</div>
                <div class="card-price">Total: R$ ${order.total.toFixed(2)}</div>
                <small>Criado: ${new Date(order.createdAt).toLocaleDateString('pt-BR')}</small>
                <div class="card-actions">
                    ${order.status === 'ABERTO' ? `<button onclick="openCart(${order.id})">Editar</button>` : ''}
                    <button class="btn-danger" onclick="deleteOrder(${order.id})">Remover</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar pedidos:', error);
    }
}

async function openCart(orderId) {
    currentOrderId = orderId;
    document.getElementById('cartSection').style.display = 'block';
    document.getElementById('currentOrderId').textContent = orderId;
    await loadCartItems();
    loadProductSelect();
}

function closeCart() {
    document.getElementById('cartSection').style.display = 'none';
    currentOrderId = null;
}

async function addItemToOrder() {
    if (!currentOrderId) {
        showAlert('Selecione um pedido primeiro', 'error');
        return;
    }

    const productId = parseInt(document.getElementById('productSelect').value);
    const quantity = parseInt(document.getElementById('quantity').value);

    if (!productId || !quantity || quantity <= 0) {
        showAlert('Selecione um produto e uma quantidade válida', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/pedidos/${currentOrderId}/itens`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity })
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(data.error || 'Erro ao adicionar item', 'error');
            return;
        }

        showAlert('Item adicionado com sucesso!', 'success');
        document.getElementById('quantity').value = '1';
        document.getElementById('productSelect').value = '';
        await loadCartItems();
        loadOrders();
    } catch (error) {
        showAlert('Erro na requisição: ' + error.message, 'error');
    }
}

async function removeItemFromOrder(productId) {
    if (!currentOrderId) return;

    try {
        const response = await fetch(`${API_BASE}/pedidos/${currentOrderId}/itens/${productId}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(data.error || 'Erro ao remover item', 'error');
            return;
        }

        showAlert('Item removido com sucesso!', 'success');
        await loadCartItems();
        loadOrders();
    } catch (error) {
        showAlert('Erro na requisição: ' + error.message, 'error');
    }
}

async function loadCartItems() {
    if (!currentOrderId) return;

    try {
        const response = await fetch(`${API_BASE}/pedidos/${currentOrderId}`);
        const data = await response.json();

        if (!response.ok) {
            showAlert('Erro ao carregar pedido', 'error');
            return;
        }

        const order = data.data;
        const cartItems = document.getElementById('cartItems');

        if (!order.items || order.items.length === 0) {
            cartItems.innerHTML = '<div class="empty-state"><p>Nenhum item no carrinho</p></div>';
            document.getElementById('orderTotal').textContent = '0.00';
            return;
        }

        cartItems.innerHTML = order.items.map(item => `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">${escapeHtml(item.name)}</div>
                    <div class="card-price">R$ ${item.price.toFixed(2)}</div>
                </div>
                <div class="item-quantity">
                    Quantidade: ${item.quantity} | Subtotal: R$ ${(item.price * item.quantity).toFixed(2)}
                </div>
                <div class="card-actions">
                    <button class="btn-danger" onclick="removeItemFromOrder(${item.productId})">Remover</button>
                </div>
            </div>
        `).join('');

        document.getElementById('orderTotal').textContent = order.total.toFixed(2);
    } catch (error) {
        console.error('Erro ao carregar itens do carrinho:', error);
    }
}

async function finalizeOrder() {
    if (!currentOrderId) return;

    try {
        const response = await fetch(`${API_BASE}/pedidos/${currentOrderId}/finalizar`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(data.error || 'Erro ao finalizar pedido', 'error');
            return;
        }

        showAlert('Pedido finalizado com sucesso!', 'success');
        closeCart();
        loadOrders();
    } catch (error) {
        showAlert('Erro na requisição: ' + error.message, 'error');
    }
}

async function deleteOrder(orderId) {
    if (!confirm('Tem certeza que deseja remover este pedido?')) return;

    // Nota: Implementar rota DELETE /pedidos/:id no back-end se necessário
    showAlert('Funcionalidade de exclusão não implementada ainda', 'error');
}

// ============ UTILITIES ============

let currentOrderId = null;

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;

    // Insere no início da página
    document.querySelector('main').insertBefore(alertDiv, document.querySelector('.section'));

    // Remove após 3 segundos
    setTimeout(() => alertDiv.remove(), 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============ INITIALIZATION ============

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadOrders();
    loadProductSelect();
});

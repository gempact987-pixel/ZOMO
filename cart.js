// Simple cart logic for cart.html
const cartList = document.getElementById('cart-list');
const cartEmpty = document.getElementById('cart-empty');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.querySelector('button.w-full.bg-pink-500');

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart') || '{}');


function renderCart() {
    // Always read latest cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart') || '{}');
    cartList.innerHTML = '';
    let total = 0;
    let hasItems = false;
    for (const [name, item] of Object.entries(cart)) {
        if (item.quantity > 0) {
            hasItems = true;
            const li = document.createElement('li');
            li.className = 'flex justify-between items-center py-2 border-b';
            li.innerHTML = `
                <span>${name}</span>
                <div class="flex items-center gap-2">
                    <button class="bg-pink-500 text-white font-bold px-2 py-1 rounded minus-btn" data-item="${name}">-</button>
                    <span class="font-bold text-pink-600">${item.quantity}</span>
                    <button class="bg-pink-500 text-white font-bold px-2 py-1 rounded plus-btn" data-item="${name}">+</button>
                    <span class='font-bold text-pink-600 ml-2'>₹${item.price * item.quantity}</span>
                </div>
            `;
            cartList.appendChild(li);
            total += item.price * item.quantity;
        }
    }
    if (!hasItems) {
        cartEmpty.style.display = 'block';
        cartTotal.textContent = '';
    } else {
        cartEmpty.style.display = 'none';
        cartTotal.textContent = `Total: ₹${total}`;
    }

    // Add event listeners for plus/minus buttons
    cartList.querySelectorAll('.plus-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = btn.getAttribute('data-item');
            cart[item].quantity++;
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        });
    });
    cartList.querySelectorAll('.minus-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = btn.getAttribute('data-item');
            cart[item].quantity = Math.max(0, cart[item].quantity - 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        });
    });
}
renderCart();

// Checkout handler: simple confirmation and cart clear
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
        // Reload cart to ensure latest state
        cart = JSON.parse(localStorage.getItem('cart') || '{}');
        const entries = Object.entries(cart).filter(([_, v]) => (v?.quantity || 0) > 0);
        if (entries.length === 0) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }
        // Persist order
        const items = entries.map(([name, info]) => ({ name, quantity: info.quantity || 0, price: info.price || 0 }));
        const total = items.reduce((sum, it) => sum + it.quantity * it.price, 0);
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push({ id: Date.now(), date: Date.now(), status: 'Pending', items, total });
        localStorage.setItem('orders', JSON.stringify(orders));

        alert('Order placed successfully! 🎉');
        localStorage.removeItem('cart');
        renderCart();
        // Redirect to home or order page
        window.location.href = 'zomo.html';
    });
}

// Smooth scroll for About Us and Contact header buttons
document.querySelector('a[href="#about-us"]')?.addEventListener('click', function(e) {
    e.preventDefault();
    const aboutSection = document.getElementById('about-us');
    if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
});

document.querySelector('a[href="#contact"]')?.addEventListener('click', function(e) {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
});
window.addEventListener('DOMContentLoaded', function() {
    // Add to Cart button logic (robust across pages and modals)
    document.querySelectorAll('.add-to-cart-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const item = btn.getAttribute('data-item');
            // Try to find quantity selector for the item (order.html cards)
            const selector = document.querySelector('.quantity-selector[data-item="' + item + '"]');

            // Extract price: prefer nearest price text in the card/modal
            let price = 0;
            const container = btn.closest('[x-data]') || btn.closest('div[data-category]') || btn.closest('div');
            if (container) {
                const priceEl = container.querySelector('span.font-bold');
                if (priceEl) {
                    const priceText = priceEl.textContent.replace(/[^\d.]/g, '');
                    price = parseFloat(priceText) || 0;
                }
                // Fallback: look for price in a block font-bold as used in modals
                if (!price) {
                    const altPriceEl = container.querySelector('span.block.text-lg.font-bold');
                    if (altPriceEl) {
                        const priceText = altPriceEl.textContent.replace(/[^\d.]/g, '');
                        price = parseFloat(priceText) || 0;
                    }
                }
            }

            let cart = JSON.parse(localStorage.getItem('cart')) || {};
            const currentQty = cart[item]?.quantity || 0;
            cart[item] = { quantity: currentQty + 1, price: price };
            localStorage.setItem('cart', JSON.stringify(cart));

            // If quantity selector exists, show it and update count
            if (selector) {
                selector.style.display = 'flex';
                let countSpan = selector.querySelector('.quantity-count');
                if (countSpan) countSpan.textContent = cart[item].quantity;
                // Hide Add to Cart button if selector is present
                btn.style.display = 'none';
            }
            updateCartBadge();
        });
    });
    // Quantity selector logic for menu items (single attachment)
    document.querySelectorAll('.quantity-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const item = btn.getAttribute('data-item');
            const card = btn.closest('div[data-category]') || btn.closest('.flex.items-center.justify-between');
            const priceText = card.querySelector('span.font-bold').textContent.replace(/[^\d.]/g, '');
            const price = parseFloat(priceText) || 0;
            let cart = JSON.parse(localStorage.getItem('cart')) || {};
            let current = cart[item]?.quantity || 0;
            if (btn.classList.contains('plus-btn')) {
                current++;
            } else if (btn.classList.contains('minus-btn')) {
                current = Math.max(0, current - 1);
            }
            cart[item] = { quantity: current, price: price };
            let countSpan = document.querySelector('.quantity-count[data-item="' + item + '"]');
            if (countSpan) countSpan.textContent = current;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();
            if (current === 0) {
                let selector = btn.closest('.quantity-selector');
                if (selector) selector.style.display = 'none';
                let addBtn = document.querySelector('.add-to-cart-btn[data-item="' + item + '"]');
                if (addBtn) addBtn.style.display = 'inline-block';
            }
        });
    });
    // On page load, sync quantity counts with cart
    let cart = JSON.parse(localStorage.getItem('cart')) || {};
    document.querySelectorAll('.quantity-count').forEach(function(span) {
        const item = span.getAttribute('data-item');
        span.textContent = cart[item]?.quantity || 0;
    });
    updateCartBadge();
});
// Responsive button click and redirect logic

document.getElementById('view-menu-btn')?.addEventListener('click', function() {
    // Scroll to Best Sellers section
    const bestSellers = document.querySelector('[aria-label="Best Sellers"]');
    if (bestSellers) {
        bestSellers.scrollIntoView({ behavior: 'smooth' });
    }
});

document.getElementById('order-now-btn')?.addEventListener('click', function() {
    // Redirect to order page (replace with actual URL if available)
    window.location.href = 'order.html';
});

document.getElementById('sign-up-btn')?.addEventListener('click', function() {
    // Redirect to signup page (replace with actual URL if available)
    window.location.href = 'signup.html';
});

// Cart Drawer Logic (order.html)
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartListEl = document.getElementById('cart-list');
const cartTotalEl = document.getElementById('cart-total');
const cartEmpty = document.getElementById('cart-empty');
const cartCloseBtn = document.getElementById('cart-drawer-close');
const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Header cart button opens drawer if present; else redirect
const cartHeaderBtn = document.getElementById('cart-header-btn');
let cartBadge = document.getElementById('cart-badge');
if (!cartBadge && cartHeaderBtn) {
    cartBadge = document.createElement('span');
    cartBadge.id = 'cart-badge';
    cartBadge.className = 'absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full px-2 py-0.5 animate-pulse';
    cartBadge.style.display = 'none';
    cartHeaderBtn.appendChild(cartBadge);
}
function updateCartBadge() {
    // Always read latest cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || {};
    let totalQty = 0;
    for (const item of Object.values(cart)) {
        totalQty += item.quantity || 0;
    }
    if (cartBadge) {
        if (totalQty > 0) {
            cartBadge.textContent = totalQty;
            cartBadge.style.display = 'inline-block';
        } else {
            cartBadge.style.display = 'none';
        }
    }
}
// Drawer open/close
function openCartDrawer() {
    if (!cartDrawer) { window.location.href = 'cart.html'; return; }
    renderCartDrawer();
    cartOverlay?.classList.remove('hidden');
    cartDrawer.classList.remove('translate-x-full');
}
function closeCartDrawer() {
    if (!cartDrawer) return;
    cartOverlay?.classList.add('hidden');
    cartDrawer.classList.add('translate-x-full');
}
if (cartHeaderBtn) {
    cartHeaderBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openCartDrawer();
    });
    updateCartBadge();
}
cartOverlay?.addEventListener('click', closeCartDrawer);
cartCloseBtn?.addEventListener('click', closeCartDrawer);

// Render drawer contents
function renderCartDrawer() {
    if (!cartListEl || !cartTotalEl || !cartEmpty) return;
    cart = JSON.parse(localStorage.getItem('cart')) || {};
    const entries = Object.entries(cart).filter(([_, v]) => (v?.quantity || 0) > 0);
    cartListEl.innerHTML = '';
    let total = 0;
    if (entries.length === 0) {
        cartEmpty.style.display = 'block';
    } else {
        cartEmpty.style.display = 'none';
        entries.forEach(([name, info]) => {
            const qty = info.quantity || 0;
            const price = info.price || 0;
            const subtotal = qty * price;
            total += subtotal;
            const li = document.createElement('li');
            li.className = 'flex items-center justify-between py-3';
            li.innerHTML = `
                <div class="flex-1">
                    <div class="font-semibold text-gray-800">${name}</div>
                    <div class="text-sm text-gray-500">₹${price} x ${qty} = ₹${subtotal}</div>
                </div>
                <div class="flex items-center gap-2">
                    <button class="px-3 py-1 bg-pink-500 text-white rounded drawer-minus" data-item="${name}">-</button>
                    <span class="min-w-[2rem] text-center">${qty}</span>
                    <button class="px-3 py-1 bg-pink-500 text-white rounded drawer-plus" data-item="${name}">+</button>
                </div>`;
            cartListEl.appendChild(li);
        });
    }
    cartTotalEl.textContent = `₹${total}`;
}

// Quantity handlers inside drawer (delegated)
cartListEl?.addEventListener('click', function(e) {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const item = target.getAttribute('data-item');
    if (!item) return;
    cart = JSON.parse(localStorage.getItem('cart')) || {};
    const entry = cart[item] || { quantity: 0, price: 0 };
    if (target.classList.contains('drawer-plus')) {
        entry.quantity += 1;
    } else if (target.classList.contains('drawer-minus')) {
        entry.quantity = Math.max(0, entry.quantity - 1);
    } else {
        return;
    }
    cart[item] = entry;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    renderCartDrawer();
});

// Checkout from drawer
cartCheckoutBtn?.addEventListener('click', function() {
    const cartObj = JSON.parse(localStorage.getItem('cart')) || {};
    const entries = Object.entries(cartObj).filter(([_, v]) => (v?.quantity || 0) > 0);
    if (entries.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    // Create order and save to localStorage
    const items = entries.map(([name, info]) => ({ name, quantity: info.quantity || 0, price: info.price || 0 }));
    const total = items.reduce((sum, it) => sum + it.quantity * it.price, 0);
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const newOrder = { id: Date.now(), date: Date.now(), status: 'Pending', items, total };
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));

    alert('Order placed successfully!');
    localStorage.setItem('cart', JSON.stringify({}));
    updateCartBadge();
    renderCartDrawer();
    closeCartDrawer();
});

// Add to cart (for demo, add a sample item)
// Remove unused addToCart and renderCart functions

// Render cart items
function renderCart() {
    if (!cartItemsList || !cartEmpty) return;
    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
    } else {
        cartEmpty.style.display = 'none';
        cart.forEach(function(item, idx) {
            const li = document.createElement('li');
            li.textContent = item;
            cartItemsList.appendChild(li);
        });
    }
}

// (Removed duplicate quantity-btn listener to prevent double increments)


// On page load, sync quantity counts with cart
window.addEventListener('DOMContentLoaded', function() {
    let cart = JSON.parse(localStorage.getItem('cart')) || {};
    document.querySelectorAll('.quantity-count').forEach(function(span) {
        const item = span.getAttribute('data-item');
        span.textContent = cart[item]?.quantity || 0;
    });
    updateCartBadge();

    // Theme toggle logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const body = document.body;
            const isDark = body.classList.toggle('dark-mode');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
            // Optionally persist theme
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        // On load, set theme from localStorage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.textContent = '☀️';
        } else {
            document.body.classList.remove('dark-mode');
            themeToggle.textContent = '🌙';
        }
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.remove('hidden');
        });
    }
    if (mobileMenu && mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
        // Close mobile menu when any link is clicked
        mobileMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
    // Mobile signup button
    const mobileSignupBtn = document.getElementById('sign-up-btn-mobile');
    if (mobileSignupBtn) {
        mobileSignupBtn.addEventListener('click', function() {
            window.location.href = 'signup.html';
        });
    }

    // Back to top behavior
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 200) {
                backToTop.style.display = 'block';
            } else {
                backToTop.style.display = 'none';
            }
        };
        window.addEventListener('scroll', toggleBackToTop);
        toggleBackToTop();
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Order page filters/sorting/search
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');
    const searchFilter = document.getElementById('search-filter');
    const menuItemsGrid = document.getElementById('menu-items');
    if (menuItemsGrid) {
        // Preserve initial static markup to restore when not viewing 'all'
        const initialMenuHTML = menuItemsGrid.innerHTML;
        let dynamicAllLoaded = false;
        // Utility: title-case from filename
        const toTitle = (name) => name
            .replace(/[-_]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/\.(png|jpg|jpeg|webp)$/i, '')
            .replace(/\b\w/g, c => c.toUpperCase());
        // Build cards from assets directory index
        const buildAllAssetsMenu = async () => {
            try {
                const res = await fetch('assets/');
                const html = await res.text();
                // Parse directory listing links
                const links = Array.from(html.matchAll(/href="([^"]+)"/g)).map(m => m[1]);
                const images = links.filter(h => /\.(png|jpg|jpeg|webp)$/i.test(h));
                if (images.length === 0) {
                    // If server doesn't expose listing, keep original grid
                    dynamicAllLoaded = false;
                    return;
                }
                const cards = images.map(href => {
                    const file = href.split('/').pop();
                    const name = toTitle(file);
                    const price = /\d+/.test(file) ? Math.max(20, (parseInt(file.match(/\d+/)[0],10) || 100)) : 100;
                    return `
                    <div class="bg-gray-50 p-4 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col" data-category="misc">
                        <img class="w-full h-32 object-cover rounded-lg mb-3" src="assets/${file}" alt="${name}">
                        <h3 class="font-semibold text-gray-800 text-lg">${name}</h3>
                        <p class="text-xs text-gray-500 mb-2">Delicious item from our collection.</p>
                        <div class="flex items-center justify-between mb-2">
                            <span class="font-bold text-lg text-pink-600">₹${price}</span>
                            <button class="bg-pink-500 text-white font-bold py-2 px-2 min-w-[110px] rounded-xl shadow-lg hover:bg-pink-600 transition add-to-cart-btn" data-item="${name}">Add to Cart</button>
                            <div class="flex items-center bg-pink-500 rounded-xl shadow-lg min-w-[110px] quantity-selector" data-item="${name}" style="display:none;">
                                <button class="text-white font-bold px-2 py-2 quantity-btn minus-btn" data-item="${name}">-</button>
                                <span class="text-white font-bold px-2 py-2 quantity-count" data-item="${name}">0</span>
                                <button class="text-white font-bold px-2 py-2 quantity-btn plus-btn" data-item="${name}">+</button>
                            </div>
                        </div>
                    </div>`;
                });
                menuItemsGrid.innerHTML = cards.join('');
                dynamicAllLoaded = true;
            } catch (e) {
                console.warn('Failed to load assets listing:', e);
                dynamicAllLoaded = false;
            }
        };
        // Delegated handlers for dynamically built items (active only in 'all')
        const ensureDelegatedHandlers = () => {
            if (menuItemsGrid.dataset.delegated === 'true') return;
            menuItemsGrid.addEventListener('click', function(e){
                const target = e.target;
                if (!(target instanceof HTMLElement)) return;
                if (!dynamicAllLoaded) return; // Only handle when dynamic grid is active
                const addBtn = target.closest('.add-to-cart-btn');
                const qtyBtn = target.closest('.quantity-btn');
                if (addBtn) {
                    const item = addBtn.getAttribute('data-item');
                    const container = addBtn.closest('div[data-category]') || addBtn.closest('div');
                    let price = 0;
                    if (container) {
                        const priceEl = container.querySelector('span.font-bold');
                        if (priceEl) {
                            const priceText = priceEl.textContent.replace(/[^\d.]/g, '');
                            price = parseFloat(priceText) || 0;
                        }
                    }
                    let cart = JSON.parse(localStorage.getItem('cart')) || {};
                    const currentQty = cart[item]?.quantity || 0;
                    cart[item] = { quantity: currentQty + 1, price: price };
                    localStorage.setItem('cart', JSON.stringify(cart));
                    const selector = menuItemsGrid.querySelector('.quantity-selector[data-item="' + item + '"]');
                    if (selector) {
                        selector.style.display = 'flex';
                        const countSpan = selector.querySelector('.quantity-count');
                        if (countSpan) countSpan.textContent = cart[item].quantity;
                        addBtn.style.display = 'none';
                    }
                    updateCartBadge();
                    return;
                }
                if (qtyBtn) {
                    const item = qtyBtn.getAttribute('data-item');
                    const card = qtyBtn.closest('div[data-category]') || qtyBtn.closest('.flex.items-center.justify-between') || qtyBtn.closest('div');
                    const priceText = card?.querySelector('span.font-bold')?.textContent?.replace(/[^\d.]/g, '') || '0';
                    const price = parseFloat(priceText) || 0;
                    let cart = JSON.parse(localStorage.getItem('cart')) || {};
                    let current = cart[item]?.quantity || 0;
                    if (qtyBtn.classList.contains('plus-btn')) {
                        current++;
                    } else if (qtyBtn.classList.contains('minus-btn')) {
                        current = Math.max(0, current - 1);
                    }
                    cart[item] = { quantity: current, price: price };
                    const countSpan = menuItemsGrid.querySelector('.quantity-count[data-item="' + item + '"]');
                    if (countSpan) countSpan.textContent = current;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    updateCartBadge();
                    if (current === 0) {
                        const selector = qtyBtn.closest('.quantity-selector');
                        if (selector) selector.style.display = 'none';
                        const addBtn2 = menuItemsGrid.querySelector('.add-to-cart-btn[data-item="' + item + '"]');
                        if (addBtn2) addBtn2.style.display = 'inline-block';
                    }
                    return;
                }
            });
            menuItemsGrid.dataset.delegated = 'true';
        };
        const getCards = () => Array.from(menuItemsGrid.querySelectorAll('[data-category]'));
        const applyFilters = () => {
            const category = categoryFilter?.value || 'all';
            const query = (searchFilter?.value || '').trim().toLowerCase();
            if (category === 'all') {
                // When 'all' selected, load from assets and show everything
                buildAllAssetsMenu().then(() => { ensureDelegatedHandlers(); applySort(); });
                return;
            }
            // Restore initial menu when not 'all'
            if (dynamicAllLoaded) {
                menuItemsGrid.innerHTML = initialMenuHTML;
                dynamicAllLoaded = false;
            }
            getCards().forEach(card => {
                const matchesCategory = category === 'all' || card.getAttribute('data-category') === category;
                const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
                const matchesSearch = query === '' || name.includes(query);
                card.style.display = matchesCategory && matchesSearch ? '' : 'none';
            });
        };
        const applySort = () => {
            if (!sortFilter) return;
            const cards = getCards().filter(card => card.style.display !== 'none');
            const byPrice = (card) => parseFloat((card.querySelector('span.font-bold')?.textContent || '').replace(/[^\d.]/g, '')) || 0;
            const byName = (card) => (card.querySelector('h3')?.textContent || '').toLowerCase();
            let comparator = null;
            switch (sortFilter.value) {
                case 'price-asc': comparator = (a,b)=>byPrice(a)-byPrice(b); break;
                case 'price-desc': comparator = (a,b)=>byPrice(b)-byPrice(a); break;
                case 'name-asc': comparator = (a,b)=>byName(a).localeCompare(byName(b)); break;
                case 'name-desc': comparator = (a,b)=>byName(b).localeCompare(byName(a)); break;
                default: comparator = null;
            }
            if (comparator) {
                cards.sort(comparator).forEach(card => menuItemsGrid.appendChild(card));
            }
        };
        categoryFilter?.addEventListener('change', function(){ applyFilters(); applySort(); });
        searchFilter?.addEventListener('input', function(){ applyFilters(); applySort(); });
        sortFilter?.addEventListener('change', function(){ applySort(); });
        // Initial run
        applyFilters();
        applySort();
    }
});
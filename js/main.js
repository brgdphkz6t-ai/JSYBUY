// JsyBuy - Premium E-Commerce Platform JavaScript

// DOM Elements
const header = document.querySelector('.header');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCart');
const cartOverlay = document.querySelector('.cart-overlay');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const shippingEl = document.getElementById('shipping');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');
const filterTabs = document.querySelectorAll('.filter-tab');
const productsGrid = document.getElementById('productsGrid');

// Cart State
let cart = JSON.parse(localStorage.getItem('jsybuy_cart')) || [];

// Products Data
const products = [
    {
        id: 1,
        name: 'Premium Hoodie Black',
        category: 'clothing',
        price: 89.99,
        originalPrice: 120.00,
        rating: 5,
        reviews: 128,
        badge: 'new',
        icon: 'Clothing'
    },
    {
        id: 2,
        name: 'Wireless Earbuds Pro',
        category: 'tech',
        price: 199.99,
        originalPrice: null,
        rating: 5,
        reviews: 256,
        badge: 'new',
        icon: 'Technology'
    },
    {
        id: 3,
        name: 'Smart Watch Ultra',
        category: 'tech',
        price: 349.99,
        originalPrice: 449.99,
        rating: 4,
        reviews: 89,
        badge: 'sale',
        icon: 'Watch'
    },
    {
        id: 4,
        name: 'Designer Jacket',
        category: 'clothing',
        price: 249.99,
        originalPrice: null,
        rating: 5,
        reviews: 67,
        badge: null,
        icon: 'Jacket'
    },
    {
        id: 5,
        name: 'Gaming Keyboard RGB',
        category: 'tech',
        price: 159.99,
        originalPrice: 199.99,
        rating: 4,
        reviews: 342,
        badge: 'sale',
        icon: 'Keyboard'
    },
    {
        id: 6,
        name: 'Running Shoes Elite',
        category: 'clothing',
        price: 179.99,
        originalPrice: null,
        rating: 5,
        reviews: 198,
        badge: 'new',
        icon: 'Sneakers'
    },
    {
        id: 7,
        name: '4K Webcam Pro',
        category: 'tech',
        price: 129.99,
        originalPrice: null,
        rating: 4,
        reviews: 156,
        badge: null,
        icon: 'Webcam'
    },
    {
        id: 8,
        name: 'Cargo Pants Tech',
        category: 'clothing',
        price: 119.99,
        originalPrice: 149.99,
        rating: 4,
        reviews: 78,
        badge: 'sale',
        icon: 'Pants'
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderProducts(products);
    updateCartUI();
    setupEventListeners();
    setupScrollEffects();
});

// Create Floating Particles
function initParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Render Products
function renderProducts(productsToRender) {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <span class="product-img">${product.icon}</span>
                ${product.badge ? `<div class="product-badges"><span class="product-badge badge-${product.badge}">${product.badge}</span></div>` : ''}
                <div class="product-actions">
                    <button class="action-btn" onclick="addToWishlist(${product.id})" aria-label="Add to wishlist">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button class="action-btn" onclick="quickView(${product.id})" aria-label="Quick view">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">
                        ${Array(product.rating).fill('<svg class="star-icon-small" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>').join('')}
                        ${Array(5 - product.rating).fill('<svg class="star-icon-small star-empty" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>').join('')}
                    </span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">£${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">£${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    openCart();
    showNotification('Added to cart!', 'success');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showNotification('Item removed', 'info');
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartUI();
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('jsybuy_cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shipping;
    
    // Update cart count
    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
        cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    // Update cart items
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon"></div>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">${item.icon}</div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-price">£${item.price.toFixed(2)}</p>
                        <div class="cart-item-controls">
                            <div class="quantity-control">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span class="quantity-display">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Update totals
    if (subtotalEl) subtotalEl.textContent = `£${subtotal.toFixed(2)}`;
    if (shippingEl) {
        shippingEl.textContent = shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`;
        if (shipping === 0) shippingEl.style.color = 'var(--primary-orange)';
    }
    if (totalEl) totalEl.textContent = `£${total.toFixed(2)}`;
}

// Open Cart
function openCart() {
    if (cartOverlay && cartSidebar) {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close Cart
function closeCart() {
    if (cartOverlay && cartSidebar) {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart events
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            window.location.href = 'pages/checkout.html';
        });
    }
    
    // Mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.textContent = navLinks.classList.contains('active') ? 'Close' : 'Menu';
        });
    }
}

// Scroll Effects
function setupScrollEffects() {
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: ${type === 'success' ? 'var(--primary-orange)' : type === 'error' ? '#ff0066' : 'var(--accent-black)'};
        color: var(--white);
        padding: 1rem 2rem;
        border-radius: var(--border-radius-md);
        font-weight: 600;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Wishlist Function (placeholder)
function addToWishlist(productId) {
    showNotification('Added to wishlist!', 'success');
}

// Quick View Function (placeholder)
function quickView(productId) {
    showNotification('Quick view coming soon!', 'info');
}

// Export for checkout page
if (typeof window !== 'undefined') {
    window.jsybuy = {
        getCart: () => cart,
        clearCart: () => {
            cart = [];
            saveCart();
            updateCartUI();
        }
    };
}

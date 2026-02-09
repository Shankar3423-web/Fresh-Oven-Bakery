/* Fresh Oven Bakery - Product Logic */

// Product Data for Cakes & Pastries
const products = [
    // Cakes
    { id: 101, name: "Chocolate Truffle Cake", price: 550.00, image: "images/cake_chocolate_truffle.png", category: "cakes" },
    { id: 102, name: "Red Velvet Cake", price: 650.00, image: "images/cake_red_velvet.png", category: "cakes" },
    { id: 103, name: "Pineapple Cream Cake", price: 450.00, image: "images/cake_pineapple_cream.png", category: "cakes" },
    { id: 104, name: "Black Forest Cake", price: 500.00, image: "images/cake_black_forest.png", category: "cakes" },
    { id: 105, name: "Butterscotch Cake", price: 480.00, image: "images/card_cakes.png", category: "cakes" },
    { id: 106, name: "Strawberry Delight", price: 520.00, image: "images/hero_sweets.png", category: "cakes" },
    { id: 107, name: "Blueberry Cheesecake", price: 850.00, image: "images/cake_red_velvet.png", category: "cakes" },
    { id: 108, name: "Mango Tango Cake", price: 600.00, image: "images/cake_pineapple_cream.png", category: "cakes" },
    { id: 109, name: "Vanilla Bean Cake", price: 400.00, image: "images/card_cakes.png", category: "cakes" },
    { id: 110, name: "Coffee Mocha Cake", price: 580.00, image: "images/cake_chocolate_truffle.png", category: "cakes" },

    // Pastries
    { id: 201, name: "Fresh Mango Pastry", price: 120.00, image: "images/pastry_mango.png", category: "pastries" },
    { id: 202, name: "Dark Chocolate Pastry", price: 150.00, image: "images/pastry_chocolate.png", category: "pastries" },
    { id: 203, name: "Butterscotch Crunch", price: 110.00, image: "images/pastry_butterscotch.png", category: "pastries" },
    { id: 204, name: "Red Velvet Slice", price: 160.00, image: "images/pastry_red_velvet.png", category: "pastries" },
    { id: 205, name: "Pista Delight Pastry", price: 140.00, image: "images/pastry_pista.png", category: "pastries" },

    // Cookies
    { id: 301, name: "Choco Chip Cookies", price: 250.00, image: "images/chocochipcookies.png", category: "cookies" },
    { id: 302, name: "Oatmeal Raisin", price: 220.00, image: "images/oatmealcookies.png", category: "cookies" },
    { id: 303, name: "Butter Cookies", price: 300.00, image: "images/buttercookies.png", category: "cookies" },
    { id: 304, name: "Red Velvet Cookies", price: 280.00, image: "images/redvelvetcookies.png", category: "cookies" },
    { id: 305, name: "Macadamia Nut", price: 350.00, image: "images/macadamiacookies.png", category: "cookies" },

    // Croissants
    { id: 401, name: "Classic Butter Croissant", price: 80.00, image: "images/classicbuttercroissant.png", category: "croissants" },
    { id: 402, name: "Chocolate Croissant", price: 100.00, image: "images/chocolatecroissant.png", category: "croissants" },
    { id: 403, name: "Almond Croissant", price: 120.00, image: "images/almondcroissant.png", category: "croissants" },

    // Puffs
    { id: 501, name: "Spicy Curry Puff", price: 30.00, image: "images/currypuff.png", category: "puffs" },
    { id: 502, name: "Egg Puff", price: 35.00, image: "images/eggpuff.png", category: "puffs" },
    { id: 503, name: "Chicken Puff", price: 45.00, image: "images/chickenpuff.png", category: "puffs" },
    { id: 504, name: "Paneer Puff", price: 40.00, image: "images/pannerpuff.png", category: "puffs" },

    // Chocolates
    { id: 601, name: "Hazelnut Chocolate Bar", price: 250.00, image: "images/hazelnutchocolate.png", category: "chocolates" },
    { id: 602, name: "Dark Chocolate Bar", price: 200.00, image: "images/darkchocolate.png", category: "chocolates" },
    { id: 603, name: "White Chocolate Bar", price: 220.00, image: "images/whitechocolate.png", category: "chocolates" }
];

// Cart State: { productId: quantity }
// Load cart from LocalStorage if available
let cart = JSON.parse(localStorage.getItem('freshOvenCart')) || {};

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    // Check which page we are on
    if (document.getElementById('cakesGrid')) {
        // We are on the products page
        renderCategory('cakes', 'cakesGrid');
        renderCategory('pastries', 'pastriesGrid');
        renderCategory('cookies', 'cookiesGrid');
        renderCategory('croissants', 'croissantsGrid');
        renderCategory('puffs', 'puffsGrid');
        renderCategory('chocolates', 'chocolatesGrid');
    }

    if (document.getElementById('billing-container')) {
        // We are on the billing page
        renderBillingPage();
    }

    updateCartIcon();
});

// Generic Render Function
function renderCategory(category, elementId) {
    const grid = document.getElementById(elementId);
    if (!grid) return;

    const categoryProducts = products.filter(p => p.category === category);

    grid.innerHTML = categoryProducts.map(product => {
        const item = cart[product.id];
        const quantity = item ? (typeof item === 'object' ? item.quantity : item) : 0;
        const currentSize = item && typeof item === 'object' ? item.size : 1;
        let weightSelectorHTML = '';

        if (category === 'cakes') {
            weightSelectorHTML = `
                <div class="weight-selector">
                    <label class="weight-label">Select Size:</label>
                    <select class="weight-select" id="size-${product.id}" onchange="updatePrice(${product.id}, this.value)">
                        <option value="1" ${currentSize == 1 ? 'selected' : ''}>1 Kg</option>
                        <option value="2" ${currentSize == 2 ? 'selected' : ''}>2 Kg</option>
                        <option value="3" ${currentSize == 3 ? 'selected' : ''}>3 Kg</option>
                    </select>
                </div>`;
        } else if (category === 'cookies') {
            weightSelectorHTML = `
                <div class="weight-selector">
                    <label class="weight-label">Select Pack:</label>
                    <select class="weight-select" id="size-${product.id}" onchange="updatePrice(${product.id}, this.value)">
                        <option value="1" ${currentSize == 1 ? 'selected' : ''}>250g</option>
                        <option value="2" ${currentSize == 2 ? 'selected' : ''}>500g</option>
                        <option value="3" ${currentSize == 3 ? 'selected' : ''}>750g</option>
                        <option value="4" ${currentSize == 4 ? 'selected' : ''}>1 Kg</option>
                    </select>
                </div>`;
        } else if (['croissants', 'puffs', 'chocolates'].includes(category)) {
            weightSelectorHTML = `
                <div class="weight-selector">
                    <label class="weight-label">Select Quantity:</label>
                    <select class="weight-select" id="size-${product.id}" onchange="updatePrice(${product.id}, this.value)">
                        <option value="1" ${currentSize == 1 ? 'selected' : ''}>1 Piece</option>
                        <option value="2" ${currentSize == 2 ? 'selected' : ''}>2 Pieces</option>
                        <option value="3" ${currentSize == 3 ? 'selected' : ''}>3 Pieces</option>
                    </select>
                </div>`;
        } else {
            // Spacer for pastries or others without size
            weightSelectorHTML = '<div style="margin-bottom: 2rem;"></div>';
        }

        return `
            <div class="product-card" id="card-${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-details">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">₹${(product.price * currentSize).toFixed(2)}</div>
                    
                    ${weightSelectorHTML}

                    <div class="cart-control" id="control-${product.id}">
                        ${getControlHTML(product.id, quantity)}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Generate the HTML for the Add/Quantity Control button area
function getControlHTML(id, quantity) {
    if (quantity === 0) {
        return `<button class="add-btn" onclick="updateQuantity(${id}, 1)">Add to Cart</button>`;
    } else {
        return `
            <div class="quantity-control">
                <button class="qty-btn" onclick="updateQuantity(${id}, -1)">-</button>
                <div class="qty-display-wrapper">
                    <i class="fas fa-shopping-cart qty-icon"></i>
                    <span class="qty-value">${quantity}</span>
                </div>
                <button class="qty-btn" onclick="updateQuantity(${id}, 1)">+</button>
            </div>
        `;
    }
}

// Handle Add/Remove Items
function updateQuantity(id, change) {
    if (!cart[id]) {
        const sizeEl = document.getElementById(`size-${id}`);
        const size = sizeEl ? parseInt(sizeEl.value) : 1;
        cart[id] = { quantity: 0, size: size };
    }

    // Support legacy number format in localStorage
    if (typeof cart[id] === 'number') {
        const sizeEl = document.getElementById(`size-${id}`);
        const size = sizeEl ? parseInt(sizeEl.value) : 1;
        cart[id] = { quantity: cart[id], size: size };
    }

    cart[id].quantity += change;

    // Prevent negative quantities
    if (cart[id].quantity < 0) cart[id].quantity = 0;

    // Remove if 0
    if (cart[id].quantity === 0) delete cart[id];

    // SAVE TO LOCAL STORAGE
    localStorage.setItem('freshOvenCart', JSON.stringify(cart));

    // Update UI based on which page we are on

    // 1. If on Products page, update the card control
    const controlDiv = document.getElementById(`control-${id}`);
    if (controlDiv) {
        const currentQty = cart[id] ? cart[id].quantity : 0;
        controlDiv.innerHTML = getControlHTML(id, currentQty);
    }

    // 2. If on Billing page, re-render the bill
    if (document.getElementById('billing-container')) {
        renderBillingPage();
    }

    // Update Global Cart Icon
    updateCartIcon();
}

// Update Top Right Cart Icon
function updateCartIcon() {
    // Sum of all items in cart
    const totalItems = Object.values(cart).reduce((sum, item) => {
        const qty = typeof item === 'object' ? item.quantity : item;
        return sum + qty;
    }, 0);

    // Update badge
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.innerText = totalItems;

        // Simple animation
        if (totalItems > 0) {
            badge.style.transform = 'scale(1.2)';
            setTimeout(() => badge.style.transform = 'scale(1)', 200);
        }
    }
}

// Update Price based on weight
function updatePrice(id, weight) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const size = parseInt(weight);
    // Logic: Base price * weight (Simple multiplier)
    const newPrice = product.price * size;

    // Find the price element in this specific card
    const card = document.getElementById(`card-${id}`);
    if (card) {
        const priceEl = card.querySelector('.product-price');
        if (priceEl) {
            priceEl.innerText = `₹${newPrice.toFixed(2)}`;
        }
    }

    // Also update cart if item exists
    if (cart[id]) {
        if (typeof cart[id] === 'number') {
            cart[id] = { quantity: cart[id], size: size };
        } else {
            cart[id].size = size;
        }
        localStorage.setItem('freshOvenCart', JSON.stringify(cart));
        
        // If on billing page, re-render
        if (document.getElementById('billing-container')) {
            renderBillingPage();
        }
        
        updateCartIcon();
    }
}

// === BILLING PAGE LOGIC ===

function renderBillingPage() {
    const container = document.getElementById('billing-items');
    const summaryList = document.getElementById('summary-list');
    const totalEl = document.getElementById('grand-total');

    if (!container || !summaryList || !totalEl) return;

    // Clear previous
    container.innerHTML = '';
    summaryList.innerHTML = '';

    let grandTotal = 0;
    let hasItems = false;

    // Loop through all products to match with cart
    products.forEach(product => {
        const item = cart[product.id];
        if (item) {
            const quantity = typeof item === 'object' ? item.quantity : item;
            const size = typeof item === 'object' ? item.size : 1;

            if (quantity > 0) {
                hasItems = true;
                const itemTotal = product.price * size * quantity;
                grandTotal += itemTotal;

                // Determine display name for size
                let sizeText = "";
                if (product.category === 'cakes') sizeText = `${size} Kg`;
                else if (product.category === 'cookies') {
                    const cookieSizes = { 1: "250g", 2: "500g", 3: "750g", 4: "1 Kg" };
                    sizeText = cookieSizes[size] || "";
                } else if (size > 1) {
                    sizeText = `${size} Pieces`;
                }

                // 1. Render Left Column Item
                const itemHTML = `
                    <div class="bill-item">
                        <div class="bill-item-img">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="bill-item-details">
                            <h4>${product.name} ${sizeText ? `<span class="bill-item-size">(${sizeText})</span>` : ""}</h4>
                            <div class="bill-price-row">
                                <span class="price-unit">₹${(product.price * size).toFixed(2)}</span>
                                <span class="price-x">x</span>
                                <span class="price-qty">${quantity}</span>
                            </div>
                        </div>
                         <div class="bill-item-total">
                            ₹${itemTotal.toFixed(2)}
                        </div>
                         <div class="bill-item-actions">
                            <button class="mini-qty-btn" onclick="updateQuantity(${product.id}, -1)">-</button>
                            <span>${quantity}</span>
                            <button class="mini-qty-btn" onclick="updateQuantity(${product.id}, 1)">+</button>
                        </div>
                    </div>
                `;
                container.innerHTML += itemHTML;

                // 2. Render Right Column Summary Entry
                const summaryHTML = `
                    <div class="summary-row">
                        <span>${product.name} ${sizeText ? `(${sizeText})` : ""} (${quantity})</span>
                        <span>₹${itemTotal.toFixed(2)}</span>
                    </div>
                `;
                summaryList.innerHTML += summaryHTML;
            }
        }
    });

    if (!hasItems) {
        container.innerHTML = '<div class="empty-cart-msg">Your cart is empty! <a href="products.html">Start Shopping</a></div>';
    }

    // Update Grand Total
    totalEl.innerText = `₹${grandTotal.toFixed(2)}`;
}

// Placeholder for Filter Logic
function filterCakes(type) {
    // Will implement filter logic later if requested
    console.log("Filtering by:", type);
}

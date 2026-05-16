// Product catalogue (custom jewellery items)
const productsData = [
    { id: 1, name: "Mini Heart Clavicle Necklace", price: 6.80, image: "necklace gold.png" },
    { id: 2, name: "White Shell Flower Pendent", price: 6.80, image: "necklace gold flower.png" },
    { id: 3, name: "Gold Stainless Steel Heart Bracelet", price: 6.80, image: "gold bracelet.png" },
    { id: 4, name: "Silver Inlaid Four Leaves Clover", price: 6.80, image: "silver ring.png" },
    { id: 5, name: "Silver Stainless Steel Heart Bracelet", price: 6.80, image: "silver bracelet.png" },
    { id: 6, name: "French Pearl Bracelet", price: 6.80, image: "pearl bracelet.jpg" },
    { id: 7, name: "Golden Fashion Quartz Watch", price: 17.10, image: "gold watch.png" },
    { id: 8, name: "French Elegant Pearl Necklace", price: 6.80, image: "pearl necklace.jpg" },
    { id: 9, name: "Silver Diamond Fashion Watch", price: 72.76, image: "silver watch.png" },
    { id: 10, name: "Rose Gold Ring", price: 6.80, image: "gold ring.png" }
];

let cart = [];

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('jewelleryCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('jewelleryCart', JSON.stringify(cart));
}

// Render products on shop.html
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    productsData.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">RM ${product.price.toFixed(2)}</div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        grid.appendChild(card);
    });

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

// Render featured products on index.html
function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    
    const featured = productsData.slice(0, 3);
    grid.innerHTML = '';
    featured.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">RM ${product.price.toFixed(2)}</div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        grid.appendChild(card);
    });

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showNotification(`Added ${product.name} to cart`);
}

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const cartCountSpan = document.getElementById('cart-count');
    const cartTotalSpan = document.getElementById('cart-total');
    
    let total = 0;
    let itemCount = 0;
    
    cart.forEach(item => {
        total += item.price * item.qty;
        itemCount += item.qty;
    });
    
    if (cartCountSpan) cartCountSpan.innerText = itemCount;
    if (cartTotalSpan) cartTotalSpan.innerText = total.toFixed(2);
    
    if (cartContainer) {
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty.</p>';
            return;
        }
        
        let html = '';
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            html += `
                <div style="display:flex; justify-content:space-between; border-bottom:1px solid #eee; padding:8px 0;">
                    <span>${item.name} x${item.qty}</span>
                    <span>RM ${itemTotal.toFixed(2)}</span>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
                </div>
            `;
        });
        cartContainer.innerHTML = html;
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.dataset.id);
                removeFromCart(id);
            });
        });
    }
}

function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
        if (cart[index].qty > 1) {
            cart[index].qty -= 1;
        } else {
            cart.splice(index, 1);
        }
        saveCart();
        updateCartUI();
    }
}

function showNotification(msg) {
    const notif = document.createElement('div');
    notif.innerText = msg;
    notif.style.position = 'fixed';
    notif.style.bottom = '20px';
    notif.style.right = '20px';
    notif.style.backgroundColor = '#d4af37';
    notif.style.color = '#1f1f1f';
    notif.style.padding = '12px 24px';
    notif.style.borderRadius = '30px';
    notif.style.fontWeight = 'bold';
    notif.style.zIndex = '999';
    notif.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items before checkout.");
        return;
    }
    
    const selectedMethod = document.querySelector('input[name="payment"]:checked');
    const methodValue = selectedMethod ? selectedMethod.value : 'toyyibpay';
    
    // Get custom account details
    const bankName = document.getElementById('bank-name') ? document.getElementById('bank-name').value : 'Maybank';
    const accName = document.getElementById('acc-name') ? document.getElementById('acc-name').value : 'Luxe Jewellery Sdn Bhd';
    const accNumber = document.getElementById('acc-number') ? document.getElementById('acc-number').value : '5123 4567 8901';
    
    const total = document.getElementById('cart-total') ? document.getElementById('cart-total').innerText : '0.00';
    
    alert(`🛍️ ORDER PLACED!\n\nPayment Method: ${methodValue.toUpperCase()}\nBank: ${bankName}\nAccount Name: ${accName}\nAccount Number: ${accNumber}\nTotal: RM ${total}\n\nWe will send payment instructions to your email. Thank you!`);
    
    cart = [];
    saveCart();
    updateCartUI();
    
    if (window.location.pathname.includes('payment.html')) {
        window.location.href = 'index.html';
    }
}

// Update account details
function updateAccountDetails() {
    const bankName = document.getElementById('bank-name').value;
    const accName = document.getElementById('acc-name').value;
    const accNumber = document.getElementById('acc-number').value;
    
    const bankDetailsDiv = document.getElementById('bank-details');
    if (bankDetailsDiv) {
        bankDetailsDiv.innerHTML = `
            <h4>Bank Transfer Account</h4>
            <p><strong>Bank:</strong> ${bankName}</p>
            <p><strong>Account Name:</strong> ${accName}</p>
            <p><strong>Account Number:</strong> ${accNumber}</p>
            <p class="note">* After checkout, you will receive payment instructions via email.</p>
        `;
    }
    
    showNotification('Account details updated!');
}

// Update bank details when payment method changes
function setupPaymentRadios() {
    const radios = document.querySelectorAll('input[name="payment"]');
    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const bankDetailsDiv = document.getElementById('bank-details');
            if (bankDetailsDiv) {
                if (e.target.
                    value === 'paypal') {
                    bankDetailsDiv.innerHTML = `<h4>PayPal Payment</h4><p>You will be redirected to PayPal to complete payment.</p><p>Business Email: sales@luxejewels.my</p>`;
                } else {
                    const bankName = document.getElementById('bank-name') ? document.getElementById('bank-name').value : 'Maybank';
                    const accName = document.getElementById('acc-name') ? document.getElementById('acc-name').value : 'Luxe Jewellery Sdn Bhd';
                    const accNumber = document.getElementById('acc-number') ? document.getElementById('acc-number').value : '5123 4567 8901';
                    bankDetailsDiv.innerHTML = `<h4>Bank Transfer Account (${e.target.value === 'toyyibpay' ? 'ToyyibPay' : 'BillPlz'})</h4>
                    <p><strong>Bank:</strong> ${bankName}</p>
                    <p><strong>Account Name:</strong> ${accName}</p>
                    <p><strong>Account Number:</strong> ${accNumber}</p>
                    <p class="note">* After checkout, you will receive payment instructions via email.</p>`;
                }
            }
        });
    });
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        renderFeatured();
    } else if (currentPage === 'shop.html') {
        renderProducts();
    } else if (currentPage === 'payment.html') {
        setupPaymentRadios();
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
        
        const updateBtn = document.getElementById('update-account');
        if (updateBtn) updateBtn.addEventListener('click', updateAccountDetails);
    }
    
    // Cart icon exists on all pages
    const checkoutBtnAny = document.getElementById('checkout-btn');
    if (checkoutBtnAny && currentPage !== 'payment.html') {
        checkoutBtnAny.addEventListener('click', () => {
            window.location.href = 'payment.html';
        });
    }
});
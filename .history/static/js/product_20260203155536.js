// Product data
const products = [
    {
        id: 1,
        name: 'Avocado',
        price: 3,
        image: '/images/Matcha.jpg',
        rating: 3,
        description: 'Yummy',
        category: 'Drinks'
    },
    {
        id: 2,
        name: 'Burger',
        price: 4,
        image: '/images/burger.png',
        rating: 5,
        description: 'Juicy beef burger',
        category: 'Food'
    }
];

// State
let qty = 1;
let currentProduct = null;
let isFavorite = false;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadDetail();
    initializeEventListeners();
});

// Load product details
function loadDetail() {
    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        showNotFoundPage();
        return;
    }

    currentProduct = product;

    // Animate and load image
    const detailImage = document.getElementById('detailImage');
    detailImage.style.opacity = '0';
    detailImage.src = product.image;
    detailImage.alt = product.name;
    
    detailImage.onload = () => {
        setTimeout(() => {
            detailImage.style.transition = 'opacity 0.5s ease';
            detailImage.style.opacity = '1';
        }, 100);
    };

    // Set product name
    setTimeout(() => {
        document.getElementById('detailName').textContent = product.name;
    }, 150);

    // Set breadcrumb
    const breadcrumb = document.getElementById('breadcrumb');
    if (product.category) {
        breadcrumb.innerHTML = `
            <span>Home</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
            </svg>
            <span>${product.category}</span>
        `;
    }

    // Set price
    setTimeout(() => {
        document.getElementById('detailPrice').textContent = `$${product.price}`;
    }, 200);

    // Set rating with animation
    setTimeout(() => {
        displayRating(product.rating);
    }, 250);

    // Set description
    setTimeout(() => {
        document.getElementById('detailDesc').textContent = product.description;
    }, 300);

    // Load related products
    loadRelatedProducts(product.id);

    // Check favorite status
    checkFavoriteStatus(product.id);
}

// Display rating
function displayRating(rating) {
    const ratingElement = document.getElementById('detailRating');
    const reviewCount = document.getElementById('reviewCount');
    
    ratingElement.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('span');
        star.innerHTML = i < rating ? '★' : '☆';
        star.style.opacity = '0';
        star.style.transform = 'scale(0) rotate(-180deg)';
        star.style.transition = 'all 0.3s ease';
        star.style.transitionDelay = `${i * 0.08}s`;
        
        if (i < rating) {
            star.style.color = '#fbbf24';
        } else {
            star.style.color = '#d1d5db';
        }
        
        ratingElement.appendChild(star);
        
        setTimeout(() => {
            star.style.opacity = '1';
            star.style.transform = 'scale(1) rotate(0deg)';
        }, 50);
    }
    
    reviewCount.textContent = `(${Math.floor(Math.random() * 500 + 50)} reviews)`;
}

// Change quantity
function changeQty(val) {
    const qtyInput = document.getElementById('qty');
    const newQty = Math.max(1, Math.min(99, qty + val));
    
    if (newQty === qty) {
        // Shake animation
        if (val < 0) {
            qtyInput.style.animation = 'shake 0.3s ease';
            setTimeout(() => {
                qtyInput.style.animation = '';
            }, 300);
        }
        return;
    }
    
    qty = newQty;
    
    // Animate change
    qtyInput.style.transform = val > 0 ? 'scale(1.15)' : 'scale(0.85)';
    qtyInput.style.color = val > 0 ? '#10b981' : '#f59e0b';
    
    setTimeout(() => {
        qtyInput.value = qty;
    }, 100);
    
    setTimeout(() => {
        qtyInput.style.transform = 'scale(1)';
        qtyInput.style.color = '';
    }, 300);
}

// Add to cart
function addToCart() {
    if (!currentProduct) return;
    
    showLoading();
    
    setTimeout(() => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingIndex = cart.findIndex(item => item.id === currentProduct.id);
        
        if (existingIndex > -1) {
            cart[existingIndex].quantity += qty;
        } else {
            cart.push({
                id: currentProduct.id,
                name: currentProduct.name,
                price: currentProduct.price,
                image: currentProduct.image,
                quantity: qty
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        
        hideLoading();
        showToast(`Added ${qty} ${currentProduct.name} to cart!`);
        
        // Reset quantity
        qty = 1;
        document.getElementById('qty').value = 1;
    }, 500);
}

// Order now
function orderNow() {
    if (!currentProduct) return;
    
    showLoading();
    
    setTimeout(() => {
        addToCart();
        setTimeout(() => {
            window.location.href = '/checkout.html';
        }, 800);
    }, 300);
}

// Toggle favorite
function toggleFavorite() {
    if (!currentProduct) return;
    
    isFavorite = !isFavorite;
    
    const heartIcons = document.querySelectorAll('#heartIcon');
    heartIcons.forEach(icon => {
        const parent = icon.closest('.icon-btn') || icon.closest('.action-btn');
        
        if (isFavorite) {
            icon.style.fill = '#ef4444';
            icon.style.stroke = '#ef4444';
            if (parent) parent.classList.add('active');
        } else {
            icon.style.fill = 'none';
            icon.style.stroke = 'currentColor';
            if (parent) parent.classList.remove('active');
        }
        
        icon.style.transform = 'scale(1.3)';
        setTimeout(() => {
            icon.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Save to localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
        if (!favorites.includes(currentProduct.id)) {
            favorites.push(currentProduct.id);
        }
        showToast('Added to favorites ❤️');
    } else {
        const index = favorites.indexOf(currentProduct.id);
        if (index > -1) {
            favorites.splice(index, 1);
        }
        showToast('Removed from favorites');
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Check favorite status
function checkFavoriteStatus(productId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    isFavorite = favorites.includes(productId);
    
    if (isFavorite) {
        const heartIcons = document.querySelectorAll('#heartIcon');
        heartIcons.forEach(icon => {
            icon.style.fill = '#ef4444';
            icon.style.stroke = '#ef4444';
            const parent = icon.closest('.icon-btn') || icon.closest('.action-btn');
            if (parent) parent.classList.add('active');
        });
    }
}

// Share product
function shareProduct() {
    if (!currentProduct) return;
    
    const url = window.location.href;
    const text = `Check out ${currentProduct.name} - $${currentProduct.price}`;
    
    if (navigator.share) {
        navigator.share({
            title: currentProduct.name,
            text: text,
            url: url
        }).catch(err => console.log('Share cancelled'));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(url).then(() => {
            showToast('Link copied to clipboard!');
        });
    }
}

// Load related products
function loadRelatedProducts(currentId) {
    const relatedContainer = document.getElementById('relatedProducts');
    const related = products.filter(p => p.id !== currentId).slice(0, 4);
    
    if (related.length === 0) {
        document.querySelector('.related-section').style.display = 'none';
        return;
    }
    
    relatedContainer.innerHTML = related.map(product => `
        <div class="related-product-card" onclick="navigateToProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">$${product.price}</div>
        </div>
    `).join('');
}

// Navigate to product
function navigateToProduct(id) {
    window.location.href = `?id=${id}`;
}

// Show not found page
function showNotFoundPage() {
    document.body.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; text-align: center; padding: 20px;">
            <h1 style="font-size: 72px; margin-bottom: 16px;">😞</h1>
            <h2 style="font-size: 24px; color: #1f2937; margin-bottom: 12px;">Product Not Found</h2>
            <p style="color: #6b7280; margin-bottom: 24px;">The product you're looking for doesn't exist.</p>
            <button onclick="window.history.back()" style="padding: 12px 32px; background: #10b981; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
                Go Back
            </button>
        </div>
    `;
}

// Show loading
function showLoading() {
    document.getElementById('loadingOverlay').classList.add('show');
}

// Hide loading
function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('show');
}

// Show toast
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize event listeners
function initializeEventListeners() {
    // Quantity input validation
    const qtyInput = document.getElementById('qty');
    if (qtyInput) {
        qtyInput.addEventListener('input', function() {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) value = 1;
            if (value > 99) value = 99;
            this.value = value;
            qty = value;
        });
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-8px); }
        75% { transform: translateX(8px); }
    }
    
    #qty {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    #heartIcon {
        transition: all 0.2s ease;
    }
    
    .qty-btn {
        position: relative;
        overflow: hidden;
    }
    
    .qty-btn::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(16, 185, 129, 0.3);
        transform: translate(-50%, -50%);
        transition: width 0.3s, height 0.3s;
    }
    
    .qty-btn:active::before {
        width: 100%;
        height: 100%;
    }
`;
document.head.appendChild(style);

// Smooth scroll
document.documentElement.style.scrollBehavior = 'smooth';
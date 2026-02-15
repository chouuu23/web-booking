// ==================== PRODUCT DATA ====================
const products = [
    {
        id: 1,
        name: 'Avocado Toast',
        price: 8.99,
        originalPrice: 10.99,
        discount: 18,
        image: '/images/Matcha.jpg',
        images: ['/images/Matcha.jpg'], // Add more images if available
        rating: 4.5,
        reviewCount: 128,
        description: 'Fresh avocado on artisan sourdough bread, topped with cherry tomatoes, feta cheese, and a drizzle of olive oil. A perfect healthy breakfast or lunch option.',
        inStock: true,
        category: 'Breakfast',
        features: [
            'Made with organic avocados',
            'Artisan sourdough bread',
            'Gluten-free option available',
            'Rich in healthy fats'
        ]
    },
    {
        id: 2,
        name: 'Classic Beef Burger',
        price: 12.99,
        originalPrice: 14.99,
        discount: 13,
        image: '/images/burger.png',
        images: ['/images/burger.png'], // Add more images if available
        rating: 5,
        reviewCount: 342,
        description: 'Juicy beef burger with premium Angus beef patty, fresh lettuce, tomatoes, pickles, caramelized onions, and our special sauce on a toasted brioche bun. Served with crispy fries.',
        inStock: true,
        category: 'Main Course',
        features: [
            '100% Angus beef',
            'Freshly ground daily',
            'Includes crispy fries',
            'Customizable toppings'
        ],
        variants: [
            { id: 1, name: 'Regular', available: true },
            { id: 2, name: 'Large', available: true },
            { id: 3, name: 'Extra Large', available: false }
        ]
    }
];

// ==================== STATE MANAGEMENT ====================
let currentProduct = null;
let currentQty = 1;
let currentImageIndex = 0;
let selectedVariant = null;
let isFavorite = false;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    loadDetail();
    initializeEventListeners();
    checkCartStatus();
});

// ==================== LOAD PRODUCT DETAILS ====================
function loadDetail() {
    try {
        // Get product ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const id = Number(urlParams.get('id'));
        
        if (!id || isNaN(id)) {
            showError('Invalid product ID');
            return;
        }

        // Find product
        const product = products.find(p => p.id === id);
        
        if (!product) {
            showError('Product not found');
            setTimeout(() => {
                window.location.href = '/'; // Redirect to home
            }, 2000);
            return;
        }

        currentProduct = product;
        renderProductDetails(product);
        
    } catch (error) {
        console.error('Error loading product:', error);
        showError('Failed to load product details');
    }
}

// ==================== RENDER PRODUCT DETAILS ====================
function renderProductDetails(product) {
    // Set product name
    const nameElement = document.getElementById('detailName');
    if (nameElement) {
        nameElement.textContent = product.name;
    }

    // Set product image
    const imageElement = document.getElementById('detailImage');
    if (imageElement) {
        imageElement.src = product.image;
        imageElement.alt = product.name;
        imageElement.onerror = function() {
            this.src = '/images/placeholder.jpg'; // Fallback image
            showToast('Image failed to load');
        };
    }

    // Set price
    const priceElement = document.getElementById('detailPrice');
    if (priceElement) {
        priceElement.textContent = `$${product.price.toFixed(2)}`;
    }

    // Set original price and discount
    if (product.originalPrice && product.originalPrice > product.price) {
        const originalPriceElement = document.getElementById('originalPrice');
        const discountElement = document.getElementById('discount');
        
        if (originalPriceElement) {
            originalPriceElement.textContent = `$${product.originalPrice.toFixed(2)}`;
            originalPriceElement.style.display = 'inline';
        }
        
        if (discountElement) {
            discountElement.textContent = `-${product.discount}%`;
            discountElement.style.display = 'inline';
        }
    }

    // Set description
    const descElement = document.getElementById('detailDesc');
    if (descElement) {
        descElement.textContent = product.description;
    }

    // Set rating
    displayRating(product.rating, product.reviewCount);

    // Set stock status
    updateStockStatus(product.inStock);

    // Display features
    if (product.features && product.features.length > 0) {
        displayFeatures(product.features);
    }

    // Display variants
    if (product.variants && product.variants.length > 0) {
        displayVariants(product.variants);
    }

    // Setup image gallery if multiple images
    if (product.images && product.images.length > 1) {
        setupImageGallery(product.images);
    }

    // Check favorite status
    checkFavoriteStatus(product.id);

    // Update page title
    document.title = `${product.name} - Product Details`;
}

// ==================== RATING DISPLAY ====================
function displayRating(rating, reviewCount) {
    const ratingElement = document.getElementById('detailRating');
    if (!ratingElement) return;

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '★';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '★';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '☆';
    }

    ratingElement.innerHTML = `${starsHTML} <span style="margin-left: 4px; color: #666;">${rating.toFixed(1)}</span>`;

    // Set review count
    const reviewCountElement = document.getElementById('reviewCount');
    if (reviewCountElement && reviewCount) {
        reviewCountElement.textContent = `(${reviewCount} reviews)`;
        reviewCountElement.style.display = 'inline';
    }
}

// ==================== STOCK STATUS ====================
function updateStockStatus(inStock) {
    const stockBadge = document.getElementById('stockBadge');
    if (!stockBadge) return;

    if (inStock) {
        stockBadge.textContent = 'In Stock';
        stockBadge.classList.remove('out-of-stock');
        stockBadge.style.background = '#e8f5e9';
        stockBadge.style.color = '#4caf50';
    } else {
        stockBadge.textContent = 'Out of Stock';
        stockBadge.classList.add('out-of-stock');
        stockBadge.style.background = '#ffebee';
        stockBadge.style.color = '#e74c3c';
        
        // Disable order buttons
        disableOrderButtons();
    }
}

// ==================== FEATURES DISPLAY ====================
function displayFeatures(features) {
    const featuresSection = document.getElementById('features');
    if (!featuresSection) return;

    featuresSection.innerHTML = '';

    features.forEach(feature => {
        const featureItem = document.createElement('div');
        featureItem.className = 'feature-item';
        featureItem.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>${feature}</span>
        `;
        featuresSection.appendChild(featureItem);
    });

    featuresSection.style.display = 'block';
}

// ==================== VARIANTS DISPLAY ====================
function displayVariants(variants) {
    const variantSection = document.getElementById('variantSection');
    const variantOptions = document.getElementById('variantOptions');
    
    if (!variantSection || !variantOptions) return;

    variantSection.style.display = 'block';
    variantOptions.innerHTML = '';

    variants.forEach(variant => {
        const option = document.createElement('button');
        option.className = `variant-option ${!variant.available ? 'disabled' : ''}`;
        option.textContent = variant.name;
        
        if (variant.available) {
            option.onclick = () => selectVariant(variant, option);
        } else {
            option.title = 'Currently unavailable';
        }
        
        variantOptions.appendChild(option);
    });
}

// ==================== SELECT VARIANT ====================
function selectVariant(variant, element) {
    selectedVariant = variant;
    
    // Update UI
    document.querySelectorAll('.variant-option').forEach(opt => {
        opt.classList.remove('active');
    });
    element.classList.add('active');
    
    showToast(`Selected: ${variant.name}`);
}

// ==================== IMAGE GALLERY ====================
function setupImageGallery(images) {
    const indicators = document.getElementById('imageIndicators');
    if (!indicators) return;

    indicators.innerHTML = '';

    images.forEach((img, index) => {
        const dot = document.createElement('div');
        dot.className = `indicator-dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => changeImage(index, images);
        indicators.appendChild(dot);
    });
}

function changeImage(index, images) {
    currentImageIndex = index;
    const imageElement = document.getElementById('detailImage');
    
    if (!imageElement) return;

    // Fade out
    imageElement.style.opacity = '0';
    imageElement.style.transform = 'scale(0.95)';

    setTimeout(() => {
        imageElement.src = images[index];
        imageElement.onload = function() {
            // Fade in
            imageElement.style.opacity = '1';
            imageElement.style.transform = 'scale(1)';
        };
    }, 200);

    // Update indicators
    document.querySelectorAll('.indicator-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// ==================== QUANTITY MANAGEMENT ====================
function changeQty(delta) {
    const qtyElement = document.getElementById('qty');
    if (!qtyElement) return;

    // Get current value
    let newQty;
    if (qtyElement.tagName === 'INPUT') {
        newQty = parseInt(qtyElement.value) || 1;
    } else {
        newQty = parseInt(qtyElement.textContent) || 1;
    }

    // Update quantity
    newQty = Math.max(1, Math.min(99, newQty + delta));
    currentQty = newQty;

    // Update display
    if (qtyElement.tagName === 'INPUT') {
        qtyElement.value = newQty;
    } else {
        qtyElement.textContent = newQty;
    }

    // Animate
    animateElement(qtyElement, 'scale(1.15)', 'scale(1)', 150);
}

// ==================== EVENT LISTENERS ====================
function initializeEventListeners() {
    // Quantity input handler
    const qtyElement = document.getElementById('qty');
    if (qtyElement && qtyElement.tagName === 'INPUT') {
        qtyElement.addEventListener('input', handleQuantityInput);
        qtyElement.addEventListener('blur', handleQuantityBlur);
        qtyElement.addEventListener('keypress', handleQuantityKeypress);
    }

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function handleQuantityInput(e) {
    let value = parseInt(e.target.value);
    if (isNaN(value) || value < 1) value = 1;
    if (value > 99) value = 99;
    e.target.value = value;
    currentQty = value;
}

function handleQuantityBlur(e) {
    if (e.target.value === '' || parseInt(e.target.value) < 1) {
        e.target.value = 1;
        currentQty = 1;
    }
}

function handleQuantityKeypress(e) {
    // Allow only numbers
    if (e.key < '0' || e.key > '9') {
        e.preventDefault();
    }
}

function handleKeyboardNavigation(e) {
    // Left/Right arrows for image gallery
    if (currentProduct && currentProduct.images && currentProduct.images.length > 1) {
        if (e.key === 'ArrowLeft') {
            const newIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
            changeImage(newIndex, currentProduct.images);
        } else if (e.key === 'ArrowRight') {
            const newIndex = (currentImageIndex + 1) % currentProduct.images.length;
            changeImage(newIndex, currentProduct.images);
        }
    }
}

// ==================== FAVORITE FUNCTIONALITY ====================
function toggleFavorite() {
    if (!currentProduct) return;

    isFavorite = !isFavorite;
    const heartIcon = document.getElementById('heartIcon');
    const favBtn = heartIcon ? heartIcon.closest('.fav-btn') : null;

    if (isFavorite) {
        if (favBtn) favBtn.classList.add('active');
        saveFavorite(currentProduct.id);
        showToast('❤️ Added to favorites');
    } else {
        if (favBtn) favBtn.classList.remove('active');
        removeFavorite(currentProduct.id);
        showToast('Removed from favorites');
    }

    // Animate heart
    if (heartIcon) {
        animateElement(heartIcon, 'scale(1.4)', 'scale(1)', 250);
    }
}

function checkFavoriteStatus(productId) {
    const favorites = getFavorites();
    isFavorite = favorites.includes(productId);

    const favBtn = document.querySelector('.fav-btn');
    if (favBtn && isFavorite) {
        favBtn.classList.add('active');
    }
}

function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem('favorites') || '[]');
    } catch {
        return [];
    }
}

function saveFavorite(productId) {
    const favorites = getFavorites();
    if (!favorites.includes(productId)) {
        favorites.push(productId);
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
}

function removeFavorite(productId) {
    let favorites = getFavorites();
    favorites = favorites.filter(id => id !== productId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// ==================== CART FUNCTIONALITY ====================
function addToCart() {
    if (!currentProduct) return;

    // Validate stock
    if (!currentProduct.inStock) {
        showToast('⚠️ Product is out of stock');
        return;
    }

    // Validate variant selection if required
    if (currentProduct.variants && currentProduct.variants.length > 0 && !selectedVariant) {
        showToast('⚠️ Please select a size');
        return;
    }

    showLoading();

    // Simulate API delay
    setTimeout(() => {
        const cartItem = {
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            quantity: currentQty,
            variant: selectedVariant,
            image: currentProduct.image,
            timestamp: Date.now()
        };

        // Get existing cart
        const cart = getCart();

        // Check for duplicate
        const existingIndex = cart.findIndex(item => 
            item.id === cartItem.id && 
            JSON.stringify(item.variant) === JSON.stringify(cartItem.variant)
        );

        if (existingIndex > -1) {
            cart[existingIndex].quantity += cartItem.quantity;
            showToast(`🛒 Updated quantity in cart`);
        } else {
            cart.push(cartItem);
            showToast(`🛒 Added ${currentQty} item(s) to cart`);
        }

        // Save cart
        saveCart(cart);
        updateCartCount();
        hideLoading();

        // Animate button
        const addBtn = document.querySelector('.add-to-cart');
        if (addBtn) {
            animateElement(addBtn, 'scale(0.95)', 'scale(1)', 150);
        }

    }, 500);
}

function orderNow() {
    if (!currentProduct) return;

    if (!currentProduct.inStock) {
        showToast('⚠️ Product is out of stock');
        return;
    }

    // Validate variant
    if (currentProduct.variants && currentProduct.variants.length > 0 && !selectedVariant) {
        showToast('⚠️ Please select a size');
        return;
    }

    // Add to cart first
    addToCart();

    // Redirect to checkout
    setTimeout(() => {
        window.location.href = '/checkout.html';
    }, 800);
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        animateElement(cartCountElement, 'scale(1.3)', 'scale(1)', 200);
    }
}

function checkCartStatus() {
    updateCartCount();
}

// ==================== UI HELPERS ====================
function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('show');
        overlay.style.display = 'flex';
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 300);
    }
}

function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    if (!toast || !toastMessage) {
        console.log(message); // Fallback
        return;
    }

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

function showError(message) {
    showToast(`❌ ${message}`, 4000);
}

function disableOrderButtons() {
    const addBtn = document.querySelector('.add-to-cart');
    const orderBtn = document.querySelector('.order-now');

    if (addBtn) {
        addBtn.disabled = true;
        addBtn.style.opacity = '0.5';
        addBtn.style.cursor = 'not-allowed';
    }

    if (orderBtn) {
        orderBtn.disabled = true;
        orderBtn.style.opacity = '0.5';
        orderBtn.style.cursor = 'not-allowed';
    }
}

function animateElement(element, fromScale, toScale, duration) {
    if (!element) return;
    
    element.style.transform = fromScale;
    element.style.transition = `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    
    setTimeout(() => {
        element.style.transform = toScale;
    }, 10);
}

// ==================== UTILITY FUNCTIONS ====================
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function calculateDiscount(originalPrice, currentPrice) {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// ==================== CLEANUP ====================
window.addEventListener('beforeunload', function() {
    // Cleanup if needed
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        products,
        changeQty,
        addToCart,
        orderNow,
        toggleFavorite
    };
}
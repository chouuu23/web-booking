// ================= API =================
const API_BASE = "https://lychou19.pythonanywhere.com/api";

let products = [];

// ================= LOAD PRODUCTS FROM BACKEND =================
async function loadProducts() {
    try {
        const res = await fetch(`${API_BASE}/products/`);
        products = await res.json();
        displayProducts();
    } catch (err) {
        console.error("Failed to load products:", err);
    }
}

// ================= DISPLAY PRODUCTS =================
function displayProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    let list = products;

    if (filter !== 'all') {
        list = products.filter(p => p.category == filter);
    }

    grid.innerHTML = list.map(p => `
        <div class="product-card" onclick="openDetail(${p.productId})">
            <img src="${p.image}" class="product-image" alt="${p.name}">
            <h3 class="product-name">${p.name}</h3>
            <p>${p.description}</p>
            <div class="product-price">$${parseFloat(p.price).toFixed(2)}</div>
            <button class="product-btn" onclick="event.stopPropagation(); addToCart(${p.productId})">
                Order Now
            </button>
        </div>
    `).join('');
}

// ================= FILTER =================
// IMPORTANT: category must be CATEGORY ID (number)
function filterProducts(categoryId) {
    displayProducts(categoryId);

    document.querySelectorAll('.filter-tab').forEach(tab =>
        tab.classList.remove('active')
    );

    event.target.classList.add('active');
}

// ================= OPEN DETAIL =================
function openDetail(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// ================= ADD TO CART =================
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(i => i.productId === productId);

    if (item) {
        item.qty += 1;
    } else {
        cart.push({ productId, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', loadProducts);

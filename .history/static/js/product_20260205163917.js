// ================= API =================
const API_BASE = "https://lychou19.pythonanywhere.com/api";

// ================= LOAD PRODUCTS =================
async function loadProducts(categoryId = null) {
    try {
        let url = `${API_BASE}/products/`;

        if (categoryId) {
            url += `?category=${categoryId}`;
        }

        const response = await fetch(url);
        const products = await response.json();

        const grid = document.getElementById("productsGrid");
        grid.innerHTML = "";

        products.forEach(p => {
            grid.innerHTML += `
                <div class="product-card">
                    <img src="${p.image}" class="product-image" alt="${p.name}">
                    <h3 class="product-name">${p.name}</h3>
                    <p>${p.description}</p>
                    <div class="product-price">$${parseFloat(p.price).toFixed(2)}</div>
                    <button class="product-btn" onclick="addToCart(${p.productId})">
                        Add to Cart
                    </button>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

// ================= FILTER BY CATEGORY =================
// USE REAL CATEGORY IDs FROM DJANGO ADMIN
function filterProducts(categoryId) {
    loadProducts(categoryId);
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
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
});

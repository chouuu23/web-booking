const API_URL = "https://lychou19.pythonanywhere.com/api/products/";

let allProducts = [];
let currentCategory = "all";

// ================= FETCH PRODUCTS =================
async function loadProducts() {
    try {
        const res = await fetch(API_URL);
        allProducts = await res.json();
        renderProducts(allProducts);
    } catch (err) {
        console.error("Failed to load products", err);
    }
}

// ================= RENDER =================
function renderProducts(products) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = `<p>No products found.</p>`;
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" class="product-image" alt="${p.name}">
            <h3 class="product-name">${p.name}</h3>
            <p class="product-price">$${p.price}</p>
            <button class="product-btn" onclick="openDetail(${p.productId})">
                Order Now
            </button>
        </div>
    `).join("");
}

// ================= FILTER =================
function filterProducts(category) {
    currentCategory = category;

    // Update active UI
    document.querySelectorAll(".filter-tab").forEach(btn =>
        btn.classList.remove("active")
    );
    document.querySelectorAll(".category-card").forEach(card =>
        card.classList.remove("active")
    );

    // Apply filter
    let filtered =
        category === "all"
            ? allProducts
            : allProducts.filter(p =>
                p.category?.toLowerCase() === category
            );

    renderProducts(filtered);
}

// ================= OPEN DETAIL =================
function openDetail(id) {
    window.location.href = `product.html?id=${id}`;
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", loadProducts);

const API_BASE = "https://lychou19.pythonanywhere.com";

let allProducts = [];
let currentCategory = "all";

document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
});

// ===============================
// FETCH PRODUCTS FROM BACKEND
// ===============================
async function loadProducts() {
    try {
        const res = await fetch(`${API_BASE}/api/products/`);
        allProducts = await res.json();
        renderProducts(allProducts);
    } catch (err) {
        console.error("Failed to load products", err);
    }
}

// ===============================
// RENDER PRODUCTS
// ===============================
function renderProducts(products) {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";

    if (!products || products.length === 0) {
        grid.innerHTML = "<p>No products found</p>";
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img class="product-image"
                 src="${API_BASE}${p.image}"
                 alt="${p.name}"
                 onerror="this.src='images/no-image.png'">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">$${p.price}</div>
            <button class="product-btn" onclick="viewProduct(${p.id})">
                View Detail
            </button>
        </div>
    `).join("");
}

// ===============================
// FILTER PRODUCTS
// ===============================
function filterProducts(event, category) {
    currentCategory = category;

    document.querySelectorAll(".filter-tab").forEach(tab =>
        tab.classList.remove("active")
    );

    event.target.classList.add("active");

    if (category === "all") {
        renderProducts(allProducts);
    } else {
        const filtered = allProducts.filter(
            p => p.category?.toLowerCase() === category.toLowerCase()
        );
        renderProducts(filtered);
    }
}

// ===============================
// VIEW DETAIL
// ===============================
function viewProduct(id) {
    window.location.href = `/product.html?id=${id}`;
}

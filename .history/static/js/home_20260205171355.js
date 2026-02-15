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
    // Normalize category
    const selected = category.toLowerCase();

    // Filter products safely
    const filtered =
        selected === "all"
            ? allProducts
            : allProducts.filter(p =>
                p.category &&
                p.category.toLowerCase() === selected
            );

    renderProducts(filtered);
}
function setActive(el) {
    document.querySelectorAll('.filter-tab')
        .forEach(tab => tab.classList.remove('active'));
    el.classList.add('active');
}


// ================= OPEN DETAIL =================
function openDetail(id) {
    window.location.href = `product.html?id=${id}`;
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", loadProducts);

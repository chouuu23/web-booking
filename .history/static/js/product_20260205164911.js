const API_BASE = "https://lychou19.pythonanywhere.com/api";

console.log("✅ product.js loaded");

async function loadProducts() {
    console.log("🚀 loadProducts() called");

    try {
        const response = await fetch(`${API_BASE}/products/`);
        console.log("📡 response:", response);

        const products = await response.json();
        console.log("📦 products:", products);

        const grid = document.getElementById("productsGrid");
        console.log("📍 grid:", grid);

        grid.innerHTML = "";

        products.forEach(p => {
            grid.innerHTML += `
                <div class="product-card">
                    <h3>${p.name}</h3>
                    <p>$${p.price}</p>
                </div>
            `;
        });

    } catch (error) {
        console.error("❌ FETCH ERROR:", error);
    }
}

document.addEventListener("DOMContentLoaded", loadProducts);

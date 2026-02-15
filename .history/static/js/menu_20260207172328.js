document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();
    setupCategoryFilters();

    const search = document.getElementById("searchInput");
    if (search) {
        search.addEventListener("input", e => {
            searchQuery = e.target.value.toLowerCase();
            renderProducts();
        });
    }
});

/* ================= CONFIG ================= */
const API_URL = "https://lychou19.pythonanywhere.com/api/products/";
let allProducts = [];
let currentCategory = "all";
let searchQuery = "";

/* ================= CATEGORY MAP ================= */
const CATEGORY_MAP = {
    1: "food",
    2: "snack",
    3: "cake",
    4: "drink"
};

/* ================= FETCH ================= */
async function fetchProducts() {
    try {
        const res = await fetch(API_URL);
        allProducts = await res.json();
        renderProducts();
    } catch (err) {
        console.error("API Error:", err);
    }
}

/* ================= RENDER ================= */
function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    let filtered = [...allProducts];

    if (currentCategory !== "all") {
        filtered = filtered.filter(p => {
            const cat =
                CATEGORY_MAP[p.category_id] ||
                CATEGORY_MAP[p.category] ||
                p.category?.categoryName?.toLowerCase() ||
                p.category?.toLowerCase();
            return cat === currentCategory;
        });
    }

    if (searchQuery) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchQuery)
        );
    }

    if (!filtered.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#777">
            No products found
        </p>`;
        return;
    }

    filtered.forEach(p => grid.appendChild(createCard(p)));
}

/* ================= CARD ================= */
function createCard(p) {
    const div = document.createElement("div");
    div.className = "product";

    const img = p.image?.startsWith("http")
        ? p.image
        : `https://lychou19.pythonanywhere.com${p.image}`;

    div.innerHTML = `
        <div class="product-image">
            <img src="${img}" alt="${p.name}">
        </div>
        <div class="product-info">
            <h3>${p.name}</h3>
            <p class="price">$${Number(p.price).toFixed(2)}</p>
            <button class="order-btn" onclick="goToDetail(${p.id})">
                Order Now
            </button>
        </div>
    `;
    return div;
}

/* ================= CATEGORY ================= */
function setupCategoryFilters() {
    document.querySelectorAll(".category").forEach(cat => {
        cat.addEventListener("click", () => {
            document.querySelectorAll(".category").forEach(c =>
                c.classList.remove("active")
            );
            cat.classList.add("active");
            currentCategory = cat.dataset.category;
            renderProducts();
        });
    });
}

/* ================= ROUTE ================= */
function goToDetail(id) {
    window.location.href = `/product.html?id=${id}`;
}

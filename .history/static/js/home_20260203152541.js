// ================= PRODUCT DATA =================
const products = [
    {
        id: 1,
        name: 'Chicken Fries',
        price: 8,
        category: 'food',
        image: '/static/images/chicken_fries.jpg',
        rating: 4,
        description: 'Crispy and tasty chicken fries'
    },
    {
        id: 2,
        name: 'Avocado Smoothie',
        price: 3,
        category: 'drink',
        image: '/static/images/avocado.jpg',
        rating: 3,
        description: 'Fresh avocado smoothie, healthy & yummy'
    },
    {
        id: 3,
        name: 'Burger',
        price: 4,
        category: 'food',
        image: '/static/images/burger.png',
        rating: 5,
        description: 'Juicy beef burger with cheese'
    }
];

let cart = [];

// ================= DISPLAY PRODUCTS =================
function displayProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="openDetail(${p.id})">
            <img src="${p.image}" class="product-image" alt="${p.name}">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">$${p.price}</div>
            <button class="product-btn">View Detail</button>
        </div>
    `).join('');
}

// ================= FILTER =================
function filterProducts(category) {
    displayProducts(category);
}

// ================= OPEN DETAIL PAGE =================
function openDetail(id) {
    window.location.href = `/menu.html?id=${id}`;
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});

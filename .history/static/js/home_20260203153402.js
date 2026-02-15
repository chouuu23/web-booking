// ================= PRODUCTS =================
const products = [
    {
        id: 1,
        name: 'Avocado',
        price: 3,
        category: 'drink',
        image: '/images/Matcha.jpg',
        rating: 3,
        description: 'Yummy'
    },
    {
        id: 2,
        name: 'Burger',
        price: 4,
        category: 'food',
        image: '/images/burger.png',
        rating: 5,
        description: 'Juicy beef burger'
    },
    {
        id: 3,
        name: 'Chicken Fries',
        price: 8,
        category: 'food',
        image: '/images/chicken_fries.jpg',
        rating: 4,
        description: 'Crispy chicken fries'
    }
];

let cart = [];

// ================= DISPLAY PRODUCTS =================
function displayProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const list = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    grid.innerHTML = list.map(p => `
        <div class="product-card" onclick="openDetail(${p.id})">
            <img src="${p.image}" class="product-image">
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">$${p.price}</div>
            <button class="product-btn">Order Now</button>
        </div>
    `).join('');
}

// ================= FILTER =================
function filterProducts(category) {
    displayProducts(category);

    document.querySelectorAll('.filter-tab').forEach(tab =>
        tab.classList.remove('active')
    );

    event.target.classList.add('active');
}

// ================= OPEN DETAIL =================
function openDetail(id) {
    window.location.href = `/product.html?id=${id}`;

}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});

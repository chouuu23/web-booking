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
    },
    {
                id: 4,
                name: 'Burger',
                price: 4,
                category: 'food',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop',
                discount: 0
            },
            {
                id: 5,
                name: 'Pasta Special',
                price: 3.5,
                category: 'food',
                image: null,
                discount: 0
            },
            {
                id: 6,
                name: 'Pizza Delight',
                price: 4.5,
                category: 'food',
                image: null,
                discount: 0
            },
            {
                id: 7,
                name: 'Fresh Donut',
                price: 2.5,
                category: 'snack',
                image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=300&fit=crop',
                discount: 20
            },
            {
                id: 8,
                name: 'Chocolate Cake',
                price: 6,
                category: 'cake',
                image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop',
                discount: 0
            },
            {
                id: 9,
                name: 'Orange Juice',
                price: 2,
                category: 'drink',
                image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop',
                discount: 0
            },
            {
                id: 10,
                name: 'Caesar Salad',
                price: 5,
                category: 'food',
                image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=300&fit=crop',
                discount: 15
            },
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

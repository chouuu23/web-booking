const products = [
    {
        id: 1,
        name: 'Avocado',
        price: 3,
        image: '/images/Matcha.jpg',
        rating: 3,
        description: 'Yummy'
    },
    {
        id: 2,
        name: 'Burger',
        price: 4,
        image: '/images/burger.png',
        rating: 5,
        description: 'Juicy beef burger'
    },
    {
        id: 3,
        name: 'Chicken Fries',
        price: 8,
        image: '/images/chicken_fries.jpg',
        rating: 4,
        description: 'Crispy chicken fries'
    }
];

let qty = 1;

// ================= LOAD DETAIL =================
function loadDetail() {
    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('detailImage').src = product.image;
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').textContent = `$${product.price}`;
    document.getElementById('detailDesc').textContent = product.description;
    document.getElementById('detailRating').innerHTML =
        '⭐'.repeat(product.rating);
}

// ================= QUANTITY =================
function changeQty(val) {
    qty = Math.max(1, qty + val);
    document.getElementById('qty').textContent = qty;
}

document.addEventListener('DOMContentLoaded', loadDetail);

// menu-routing.js - Handle order button clicks and route to product page

document.addEventListener('DOMContentLoaded', function() {
    // Get all order buttons
    const orderButtons = document.querySelectorAll('.order-btn');
    
    // Add click event listener to each button
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the product information from the parent elements
            const productCard = this.closest('.product');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            const productDescription = productCard.querySelector('.description').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            
            // Create product data object
            const productData = {
                name: productName,
                price: productPrice,
                description: productDescription,
                image: productImage
            };
            
            // Store product data in sessionStorage to access on product.html page
            sessionStorage.setItem('selectedProduct', JSON.stringify(productData));
            
            // Route to product.html page
            window.location.href = '/product.html';
        });
    });
});
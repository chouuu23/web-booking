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
    }
];

let qty = 1;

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

function changeQty(val) {
    qty = Math.max(1, qty + val);
    document.getElementById('qty').textContent = qty;
}

document.addEventListener('DOMContentLoaded', loadDetail);

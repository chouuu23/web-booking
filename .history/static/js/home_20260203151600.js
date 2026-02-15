html
<script>
        // Products Data
        const products = [
            {
                id: 1,
                name: 'Chicken Fries',
                price: 8,
                category: 'food',
                image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=300&h=300&fit=crop',
                discount: 0
            },
            {
                id: 2,
                name: 'Stack Meat',
                price: 15,
                category: 'food',
                image: null,
                discount: 40
            },
            {
                id: 3,
                name: 'Avocado Smoothie',
                price: 3,
                category: 'drink',
                image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=300&h=300&fit=crop',
                discount: 0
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
            }
        ];

        let cart = [];
        let currentFilter = 'all';

        // Display products
        function displayProducts(filter = 'all') {
            const grid = document.getElementById('productsGrid');
            const filteredProducts = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter);

            grid.innerHTML = filteredProducts.map(product => `
                <div class="product-card">
                    ${product.image 
                        ? `<img src="${product.image}" alt="${product.name}" class="product-image">` 
                        : `<div class="product-placeholder">🍽️</div>`
                    }
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">$${product.price}</div>
                    ${product.discount > 0 
                        ? `<div class="product-discount">${product.discount}% off</div>` 
                        : ''
                    }
                    <button class="product-btn" onclick="addToCart(${product.id})">Order Now</button>
                </div>
            `).join('');
        }

        // Filter products
        function filterProducts(category) {
            currentFilter = category;
            displayProducts(category);
            
            // Update active tab
            document.querySelectorAll('.filter-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            event.target.classList.add('active');
        }

        // Add to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            cart.push(product);
            updateCartCount();
            alert(`${product.name} added to cart!`);
        }

        // Update cart count
        function updateCartCount() {
            document.querySelector('.cart-count').textContent = cart.length;
        }

        // Cart button click
        document.getElementById('cartBtn').addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
            } else {
                const cartItems = cart.map(item => `${item.name} - $${item.price}`).join('\n');
                const total = cart.reduce((sum, item) => sum + item.price, 0);
                alert(`Cart Items:\n${cartItems}\n\nTotal: $${total.toFixed(2)}`);
            }
        });

        // Wishlist button
        document.getElementById('wishlistBtn').addEventListener('click', () => {
            alert('Wishlist feature coming soon!');
        });

        // Calendar button
        document.getElementById('calendarBtn').addEventListener('click', () => {
            alert('Order scheduling feature coming soon!');
        });

        // Initialize
        displayProducts();
    </script>
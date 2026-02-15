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

    if (!product) {
        // Show error state with animation
        document.body.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; text-align: center; padding: 20px; animation: fadeIn 0.5s ease;">
                <h2 style="font-size: 48px; margin-bottom: 16px;">😞</h2>
                <h3 style="color: #666; margin-bottom: 8px;">Product not found</h3>
                <button onclick="history.back()" style="margin-top: 20px; padding: 12px 24px; background: #ff9800; color: white; border: none; border-radius: 12px; cursor: pointer; font-size: 16px;">Go Back</button>
            </div>
        `;
        return;
    }

    // Animate elements on load
    const detailImage = document.getElementById('detailImage');
    const detailName = document.getElementById('detailName');
    const detailPrice = document.getElementById('detailPrice');
    const detailDesc = document.getElementById('detailDesc');
    const detailRating = document.getElementById('detailRating');

    // Set image with fade-in effect
    detailImage.style.opacity = '0';
    detailImage.src = product.image;
    detailImage.onload = () => {
        detailImage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        detailImage.style.opacity = '1';
        detailImage.style.transform = 'scale(1)';
    };
    detailImage.style.transform = 'scale(0.9)';

    // Animate text content with stagger
    setTimeout(() => {
        detailName.textContent = product.name;
        detailName.style.animation = 'slideInUp 0.5s ease forwards';
    }, 100);

    setTimeout(() => {
        detailPrice.textContent = `$${product.price}`;
        detailPrice.style.animation = 'slideInUp 0.5s ease forwards';
        // Add price pulse animation
        detailPrice.style.fontWeight = 'bold';
    }, 200);

    setTimeout(() => {
        // Create animated star rating
        detailRating.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            const star = document.createElement('span');
            star.textContent = '⭐';
            star.style.display = 'inline-block';
            star.style.opacity = '0';
            star.style.transform = 'scale(0) rotate(-180deg)';
            star.style.transition = 'all 0.3s ease';
            star.style.transitionDelay = `${i * 0.1}s`;
            
            if (i < product.rating) {
                detailRating.appendChild(star);
                // Trigger animation
                setTimeout(() => {
                    star.style.opacity = '1';
                    star.style.transform = 'scale(1) rotate(0deg)';
                }, 10);
            } else {
                // Empty stars
                star.textContent = '☆';
                star.style.opacity = '0.3';
                detailRating.appendChild(star);
                setTimeout(() => {
                    star.style.opacity = '0.3';
                    star.style.transform = 'scale(1) rotate(0deg)';
                }, 10);
            }
        }
    }, 300);

    setTimeout(() => {
        detailDesc.textContent = product.description;
        detailDesc.style.animation = 'slideInUp 0.5s ease forwards';
    }, 400);

    // Add ripple effect to order button
    const orderBtn = document.querySelector('.order-now');
    if (orderBtn) {
        orderBtn.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple-effect';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }
}

function changeQty(val) {
    const qtyElement = document.getElementById('qty');
    const newQty = Math.max(1, qty + val);
    
    // Only update if value changed
    if (newQty === qty) {
        // Shake animation when trying to go below 1
        if (val < 0) {
            qtyElement.style.animation = 'shake 0.3s ease';
            setTimeout(() => {
                qtyElement.style.animation = '';
            }, 300);
        }
        return;
    }
    
    qty = newQty;
    
    // Animate the quantity change
    if (val > 0) {
        // Increase animation - scale up
        qtyElement.style.transform = 'scale(1.3)';
        qtyElement.style.color = '#4caf50';
    } else {
        // Decrease animation - scale down
        qtyElement.style.transform = 'scale(0.8)';
        qtyElement.style.color = '#ff9800';
    }
    
    // Update text with slight delay for smooth transition
    setTimeout(() => {
        qtyElement.textContent = qty;
    }, 100);
    
    // Reset animation
    setTimeout(() => {
        qtyElement.style.transform = 'scale(1)';
        qtyElement.style.color = '';
    }, 300);
    
    // Add button press animation
    const buttons = document.querySelectorAll('.quantity button');
    buttons.forEach(btn => {
        if (btn.onclick && btn.onclick.toString().includes(val)) {
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        }
    });
}

// Add keyframe animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Smooth transitions for quantity */
    #qty {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        display: inline-block;
    }
    
    /* Button hover effects */
    .quantity button {
        transition: all 0.2s ease;
    }
    
    .quantity button:hover {
        transform: scale(1.1);
        box-shadow: 0 4px 12px rgba(255, 152, 0, 0.4);
    }
    
    .quantity button:active {
        transform: scale(0.95);
    }
    
    /* Order button enhancement */
    .order-now {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
    }
    
    .order-now:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(255, 152, 0, 0.4);
    }
    
    .order-now:active {
        transform: translateY(0);
    }
    
    /* Back button animation */
    .back-btn {
        transition: all 0.3s ease;
    }
    
    .back-btn:hover {
        transform: translateX(-3px);
        background: #ff9800;
        color: white;
    }
    
    /* Image hover effect */
    #detailImage {
        transition: transform 0.3s ease;
        cursor: pointer;
    }
    
    #detailImage:hover {
        transform: scale(1.05) !important;
    }
    
    /* Star rating hover */
    .rating span {
        transition: transform 0.2s ease;
        display: inline-block;
    }
    
    .rating span:hover {
        transform: scale(1.2);
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDetail();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add fade-in to body
    document.body.style.animation = 'fadeIn 0.5s ease';
});

// Add image click to view larger (optional enhancement)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const detailImage = document.getElementById('detailImage');
        if (detailImage) {
            detailImage.style.cursor = 'pointer';
            detailImage.addEventListener('click', function() {
                this.style.transform = this.style.transform === 'scale(1.5)' ? 'scale(1)' : 'scale(1.5)';
            });
        }
    }, 500);
});
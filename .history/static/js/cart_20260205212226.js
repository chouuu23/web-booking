// ================= LOAD CART =================
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// ================= SAVE CART =================
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ================= RENDER CART =================
function renderCart() {
    const cartItemsDiv = document.getElementById("cartItems");
    const totalPriceEl = document.getElementById("totalPrice");

    let cart = getCart();

    // ✅ FILTER INVALID ITEMS (FIXED qty -> quantity)
    cart = cart.filter(item =>
        item &&
        item.name &&
        typeof item.price === "number" &&
        typeof item.quantity === "number"
    );

    saveCart(cart);

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        totalPriceEl.textContent = "0.00";
        return;
    }

    let total = 0;

    cartItemsDiv.innerHTML = cart.map((item, index) => {
        total += item.price * item.quantity;

        return `
            <div class="cart-item">
                <img src="${item.image || 'static/img/placeholder.png'}">
                <div class="cart-info">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${index})">✕</button>
                </div>
            </div>
        `;
    }).join("");

    totalPriceEl.textContent = total.toFixed(2);
}

// ================= CHANGE QTY =================
function changeQty(index, amount) {
    let cart = getCart();
    cart[index].quantity += amount;

    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    saveCart(cart);
    renderCart();
}

// ================= REMOVE ITEM =================
function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

// ================= CHECKOUT =================
function goCheckout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    // Save for next page
    sessionStorage.setItem("finalBooking", JSON.stringify({
        orderItems: cart
    }));

    window.location.href = "book_time.html";
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", renderCart);

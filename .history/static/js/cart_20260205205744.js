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

    // ✅ FILTER INVALID ITEMS
    cart = cart.filter(item =>
        item &&
        item.name &&
        typeof item.price === "number" &&
        typeof item.qty === "number"
    );

    saveCart(cart);

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        totalPriceEl.textContent = "0.00";
        return;
    }

    let total = 0;

    cartItemsDiv.innerHTML = cart.map((item, index) => {
        total += item.price * item.qty;

        return `
            <div class="cart-item">
                <img src="${item.image || 'static/img/placeholder.png'}">
                <div class="cart-info">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})">✕</button>
                </div>
            </div>
        `;
    }).join("");

    totalPriceEl.textContent = total.toFixed(2);
}


// ================= CHANGE QTY =================
function changeQty(index, amount) {
    let cart = getCart();
    cart[index].qty += amount;

    if (cart[index].qty < 1) {
        cart[index].qty = 1;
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

    window.location.href = "book_time.html";
}


// ================= INIT =================
document.addEventListener("DOMContentLoaded", renderCart);

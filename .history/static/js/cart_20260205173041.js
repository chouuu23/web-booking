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

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        totalPriceEl.textContent = "0";
        return;
    }

    let total = 0;

    cartItemsDiv.innerHTML = cart.map((item, index) => {
        total += item.price * item.qty;

        return `
            <div class="cart-item">
                <img src="${item.image}">
                <div class="cart-info">
                    <h3>${item.name}</h3>
                    <p>$${item.price}</p>
                </div>

                <div class="cart-actions">
                    <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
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
    window.location.href = "checkout.html";
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", renderCart);

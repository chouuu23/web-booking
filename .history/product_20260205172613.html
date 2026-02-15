const API_URL = "https://lychou19.pythonanywhere.com/api/products/";

// ================= GET PRODUCT ID FROM URL =================
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

// ================= FETCH SINGLE PRODUCT =================
async function loadProductDetail() {
    const productId = getProductId();

    if (!productId) {
        showNotFound();
        return;
    }

    try {
        const res = await fetch(`${API_URL}${productId}/`);
        if (!res.ok) throw new Error("Product not found");

        const product = await res.json();
        renderProduct(product);

    } catch (err) {
        console.error(err);
        showNotFound();
    }
}

// ================= RENDER PRODUCT =================
function renderProduct(p) {
    document.getElementById("detailName").textContent = p.name;
    document.getElementById("detailPrice").textContent = `$${p.price}`;
    document.getElementById("detailDesc").textContent =
        p.description || "No description available";
    document.getElementById("detailImage").src = p.image;

    // Rating (optional)
    if (document.getElementById("detailRating")) {
        document.getElementById("detailRating").innerHTML =
            "⭐".repeat(p.rating || 4);
    }
}

// ================= NOT FOUND =================
function showNotFound() {
    document.body.innerHTML = `
        <div style="height:100vh;display:flex;flex-direction:column;
        justify-content:center;align-items:center;">
            <h2>😞 Product Not Found</h2>
            <a href="index.html">Go Back</a>
        </div>
    `;
}

// ================= QUANTITY =================
function changeQty(amount) {
    const qtyInput = document.getElementById("qty");
    let value = parseInt(qtyInput.value) + amount;
    if (value < 1) value = 1;
    qtyInput.value = value;
}

// ================= CART =================
function addToCart() {
    const productId = getProductId();
    const qty = parseInt(document.getElementById("qty").value);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id == productId);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id: productId,
            name: document.getElementById("detailName").textContent,
            price: document.getElementById("detailPrice").textContent.replace("$", ""),
            image: document.getElementById("detailImage").src,
            qty: qty
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

// ================= ORDER NOW =================
function orderNow() {
    addToCart();
    window.location.href = "cart.html";
}

// ================= FAVORITE =================
function toggleFavorite() {
    alert("Favorite feature coming soon ❤️");
}

// ================= SHARE =================
function shareProduct() {
    navigator.share
        ? navigator.share({ title: document.title, url: window.location.href })
        : alert("Copy link: " + window.location.href);
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", loadProductDetail);

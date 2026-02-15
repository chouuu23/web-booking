// ================= API =================
const API_BASE = "https://lychou19.pythonanywhere.com/api";

// ================= GET PRODUCT ID FROM URL =================
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

// ================= LOAD PRODUCT DETAIL =================
async function loadProductDetail() {
    const productId = getProductId();
    if (!productId) return;

    try {
        showLoading(true);

        const res = await fetch(`${API_BASE}/products/${productId}/`);
        const product = await res.json();

        // Image
        document.getElementById("detailImage").src = product.image;

        // Name
        document.getElementById("detailName").textContent = product.name;

        // Price
        document.getElementById("detailPrice").textContent =
            `$${parseFloat(product.price).toFixed(2)}`;

        // Description
        document.getElementById("detailDesc").textContent =
            product.description || "No description available.";

        // Rating
        renderStars(product.rating || 0);

        // Breadcrumb category
        document.getElementById("breadcrumb").innerHTML = `
            <span>Home</span>
            <svg width="12" height="12" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6"/>
            </svg>
            <span>Category ${product.category}</span>
        `;

    } catch (err) {
        console.error("Failed to load product detail:", err);
    } finally {
        showLoading(false);
    }
}

// ================= RENDER STARS =================
function renderStars(rating) {
    const starContainer = document.getElementById("detailRating");
    starContainer.innerHTML = "";

    const fullStars = Math.round(rating);

    for (let i = 1; i <= 5; i++) {
        starContainer.innerHTML += i <= fullStars ? "⭐" : "☆";
    }

    document.getElementById("reviewCount").textContent =
        `(${rating.toFixed(1)} rating)`;
}

// ================= QUANTITY CONTROL =================
function changeQty(value) {
    const qtyInput = document.getElementById("qty");
    let qty = parseInt(qtyInput.value) + value;

    if (qty < 1) qty = 1;
    if (qty > 99) qty = 99;

    qtyInput.value = qty;
}

// ================= ADD TO CART =================
function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = {
        id: document.getElementById('detailName').textContent,
        name: document.getElementById('detailName').textContent,
        price: parseFloat(
            document.getElementById('detailPrice').textContent.replace('$', '')
        ),
        qty: parseInt(document.getElementById('qty').value),
        image: document.getElementById('detailImage').src
    };

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += product.qty;
    } else {
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart ✅");
}


// ================= FAVORITE =================
function toggleFavorite() {
    document.getElementById("heartIcon").classList.toggle("active");
}

// ================= SHARE =================
function shareProduct() {
    navigator.share?.({
        title: document.getElementById("detailName").textContent,
        url: window.location.href
    });
}

// ================= UI HELPERS =================
function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMessage").textContent = message;

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

function showLoading(show) {
    document.getElementById("loadingOverlay").style.display =
        show ? "flex" : "none";
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", loadProductDetail);


<script>
function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = {
        id: document.getElementById('detailName').textContent,
        name: document.getElementById('detailName').textContent,
        price: parseFloat(
            document.getElementById('detailPrice').textContent.replace('$', '')
        ),
        qty: parseInt(document.getElementById('qty').value),
        image: document.getElementById('detailImage').src
    };

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += product.qty;
    } else {
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart ✅");
}
</script>


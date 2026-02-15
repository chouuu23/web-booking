function initLayout() {

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (menuToggle) {
        menuToggle.onclick = () => {
            sidebar.classList.toggle("active");
            overlay.classList.toggle("active");
        };
    }

    if (overlay) {
        overlay.onclick = () => {
            sidebar.classList.remove("active");
            overlay.classList.remove("active");
        };
    }

    updateCartCounts();
}

function updateCartCounts() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    const cartEl = document.getElementById("cartCount");
    const favEl = document.getElementById("favoriteCount");

    if (cartEl) {
        cartEl.textContent = cart.length;
        cartEl.classList.toggle("empty", cart.length === 0);
    }

    if (favEl) {
        favEl.textContent = favorites.length;
        favEl.classList.toggle("empty", favorites.length === 0);
    }
}

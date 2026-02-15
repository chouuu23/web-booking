// Run AFTER components are injected
function initSidebar() {
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (!menuToggle || !sidebar || !overlay) {
        console.warn("Sidebar elements not found");
        return;
    }

    menuToggle.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });
}

// Logout (used by sidebar)
function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login.html";
}

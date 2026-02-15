async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
    // Load components FIRST
    await loadComponent("sidebar", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    // THEN bind sidebar events
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (!menuToggle || !sidebar || !overlay) {
        console.error("Sidebar elements missing");
        return;
    }

    menuToggle.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
        document.body.classList.add("sidebar-open");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
        document.body.classList.remove("sidebar-open");
    });
});

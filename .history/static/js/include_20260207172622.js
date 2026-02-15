function loadComponent(id, file) {
    return fetch(file)
        .then(res => res.text())
        .then(html => {
            document.getElementById(id).innerHTML = html;
        });
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("header-container", "/components/header.html");
    await loadComponent("sidebar-container", "/components/sidebar.html");
    await loadComponent("footer-container", "/components/footer.html");

    // 🔥 INIT SIDEBAR AFTER HTML EXISTS
    if (typeof initSidebar === "function") {
        initSidebar();
    }
});

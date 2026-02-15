async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("sidebar", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    document.addEventListener("click", (e) => {
        if (e.target.closest("#menuToggle")) {
            sidebar.classList.add("active");
            sidebarOverlay.classList.add("active");
            document.body.classList.add("sidebar-open");
        }

        if (e.target.id === "sidebarOverlay") {
            sidebar.classList.remove("active");
            sidebarOverlay.classList.remove("active");
            document.body.classList.remove("sidebar-open");
        }
    });
});

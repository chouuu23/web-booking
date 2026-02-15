async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {

    // ✅ CORRECT RELATIVE PATHS
    await loadComponent("sidebar", "../components/sidebar.html");
    await loadComponent("header", "../components/header.html");
    await loadComponent("footer", "../components/footer.html");

    // ✅ NOW ELEMENTS EXIST
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    if (menuToggle && sidebar && sidebarOverlay) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.add("active");
            sidebarOverlay.classList.add("active");
            document.body.classList.add("sidebar-open");
        });

        sidebarOverlay.addEventListener("click", () => {
            sidebar.classList.remove("active");
            sidebarOverlay.classList.remove("active");
            document.body.classList.remove("sidebar-open");
        });
    }
});

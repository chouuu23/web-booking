async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {

    await loadComponent("sidebar-container", "../components/sidebar.html");
    await loadComponent("header", "../components/header.html");
    await loadComponent("footer", "../components/footer.html");

    // 🔥 NOW SELECT REAL ELEMENTS
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".sidebar-overlay");

    if (menuToggle && sidebar && overlay) {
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
    }
});

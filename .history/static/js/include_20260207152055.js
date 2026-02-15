async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("sidebar-container", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    // WAIT ONE FRAME (IMPORTANT)
    requestAnimationFrame(() => {
        const menuToggle = document.getElementById("menuToggle");
        const sidebar = document.querySelector(".sidebar");
        const overlay = document.querySelector(".sidebar-overlay");

        if (!menuToggle || !sidebar || !overlay) {
            console.error("Sidebar elements missing");
            return;
        }

        menuToggle.onclick = () => {
            sidebar.classList.add("active");
            overlay.classList.add("active");
            document.body.classList.add("sidebar-open");
        };

        overlay.onclick = () => {
            sidebar.classList.remove("active");
            overlay.classList.remove("active");
            document.body.classList.remove("sidebar-open");
        };
    });
});

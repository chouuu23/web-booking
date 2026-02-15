async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("sidebar", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    // GLOBAL CLICK HANDLER (SAFE)
    document.addEventListener("click", (e) => {

        // OPEN SIDEBAR
        if (e.target.closest("#menuToggle")) {
            document.getElementById("sidebar")?.classList.add("active");
            document.getElementById("sidebarOverlay")?.classList.add("active");
            document.body.classList.add("sidebar-open");
            return;
        }

        // CLOSE SIDEBAR (OVERLAY)
        if (e.target.classList.contains("sidebar-overlay")) {
            document.getElementById("sidebar")?.classList.remove("active");
            document.getElementById("sidebarOverlay")?.classList.remove("active");
            document.body.classList.remove("sidebar-open");
        }
    });
});

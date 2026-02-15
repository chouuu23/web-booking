async function loadComponent(id, file) {
    const res = await fetch(file);
    document.getElementById(id).innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("sidebar", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    document.addEventListener("click", e => {
        if (e.target.id === "menuToggle") {
            document.getElementById("sidebar").classList.add("active");
            document.getElementById("sidebarOverlay").classList.add("active");
        }

        if (e.target.id === "sidebarOverlay") {
            document.getElementById("sidebar").classList.remove("active");
            document.getElementById("sidebarOverlay").classList.remove("active");
        }
    });
});

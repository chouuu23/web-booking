function loadComponent(id, file) {
    return fetch(file)
        .then(res => res.text())
        .then(html => {
            document.getElementById(id).innerHTML = html;
        });
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("sidebar", "/components/sidebar.html");
    await loadComponent("header", "/components/header.html");
    await loadComponent("footer", "/components/footer.html");

    // Sidebar toggle AFTER load
    document.addEventListener("click", e => {
        if (e.target.id === "menuToggle") {
            document.querySelector(".sidebar").classList.add("active");
            document.querySelector(".sidebar-overlay").classList.add("active");
            document.body.classList.add("sidebar-open");
        }

        if (e.target.classList.contains("sidebar-overlay")) {
            document.querySelector(".sidebar").classList.remove("active");
            document.querySelector(".sidebar-overlay").classList.remove("active");
            document.body.classList.remove("sidebar-open");
        }
    });
});

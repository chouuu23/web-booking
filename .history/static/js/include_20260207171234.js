function loadComponent(id, file) {
    fetch(file)
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP error " + response.status);
            }
            return response.text();
        })
        .then(html => {
            document.getElementById(id).innerHTML = html;
        })
        .catch(err => console.error("Component load error:", err));
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("header-container", "/components/header.html");
    loadComponent("sidebar-container", "/components/sidebar.html");
    loadComponent("footer-container", "/components/footer.html");
});

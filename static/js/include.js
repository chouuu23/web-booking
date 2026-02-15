document.addEventListener("DOMContentLoaded", () => {
    loadComponent("header-container", "/components/header.html");
    loadComponent("sidebar-container", "/components/sidebar.html");
    loadComponent("footer-container", "/components/footer.html");
});

function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
            initLayout();
        });
}

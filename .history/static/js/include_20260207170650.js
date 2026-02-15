// Load components
function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => document.getElementById(id).innerHTML = data);
}

// Sidebar toggle
document.addEventListener("click", (e) => {
    if (e.target.id === "menuToggle") {
        document.getElementById("sidebar").classList.toggle("active");
        document.getElementById("sidebarOverlay").classList.toggle("active");
    }

    if (e.target.id === "sidebarOverlay") {
        document.getElementById("sidebar").classList.remove("active");
        e.target.classList.remove("active");
    }
});

// Theme
function setTheme(theme) {
    document.body.classList.toggle("dark-theme", theme === "dark");
    localStorage.setItem("theme", theme);
}

// Logout
function logout() {
    if (confirm("Logout?")) {
        localStorage.clear();
        location.href = "/login.html";
    }
}

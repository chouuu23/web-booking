document.addEventListener("click", e => {
    if (e.target.id === "menuToggle") {
        document.getElementById("sidebar")?.classList.add("active");
        document.getElementById("sidebarOverlay")?.classList.add("active");
    }

    if (e.target.id === "sidebarOverlay") {
        document.getElementById("sidebar")?.classList.remove("active");
        e.target.classList.remove("active");
    }
});

function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login.html";
}

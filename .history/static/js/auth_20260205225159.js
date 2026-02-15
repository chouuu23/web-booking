<script>
function logout() {
    if (confirm('Are you sure you want to logout?')) {

        // 🔥 CLEAR JWT TOKENS
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");

        // ✅ REDIRECT TO REGISTER PAGE
        window.location.href = "/register.html";
    }
}
</script>

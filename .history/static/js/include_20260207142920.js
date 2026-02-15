function loadHTML(id, file) {
    fetch(file)
        .then(res => {
            if (!res.ok) throw new Error("Failed to load " + file);
            return res.text();
        })
        .then(html => {
            document.getElementById(id).innerHTML = html;
        })
        .catch(err => console.error(err));
}

document.addEventListener("DOMContentLoaded", () => {
    loadHTML("header", "/header.html");
    loadHTML("footer", "/footer.html");
});

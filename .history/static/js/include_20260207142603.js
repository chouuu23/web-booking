function loadHTML(elementId, filePath) {
    fetch(filePath)
        .then(res => {
            if (!res.ok) throw new Error("Failed to load " + filePath);
            return res.text();
        })
        .then(html => {
            document.getElementById(elementId).innerHTML = html;
        })
        .catch(err => console.error(err));
}

document.addEventListener("DOMContentLoaded", () => {
    loadHTML("header", "/header.html");
    loadHTML("footer", "/footer.html");
});

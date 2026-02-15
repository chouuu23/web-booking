// ================= GET PRODUCT ID =================
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (!productId) {
    showNotFound();
}

// ================= FETCH PRODUCT =================
fetch(`https://lychou19.pythonanywhere.com/api/products/${productId}/`)
    .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
    })
    .then(product => {
        renderProduct(product);
    })
    .catch(() => {
        showNotFound();
    });

// ================= RENDER =================
function renderProduct(p) {
    document.getElementById("detailImage").src = p.image;
    document.getElementById("detailName").textContent = p.name;
    document.getElementById("detailPrice").textContent = `$${p.price}`;
    document.getElementById("detailDesc").textContent = p.description || "No description";
}

// ================= NOT FOUND =================
function showNotFound() {
    document.body.innerHTML = `
        <div style="text-align:center; margin-top:100px">
            <h1>😞 Product Not Found</h1>
            <button onclick="history.back()">Go Back</button>
        </div>
    `;
}

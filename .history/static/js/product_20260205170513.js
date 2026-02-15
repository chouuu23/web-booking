// // ===================================================
// // CONFIG
// // ===================================================
// const API_BASE = "https://lychou19.pythonanywhere.com";

// // ===================================================
// // STATE
// // ===================================================
// let qty = 1;
// let currentProduct = null;
// let isFavorite = false;

// // ===================================================
// // INIT
// // ===================================================
// document.addEventListener("DOMContentLoaded", () => {
//     loadDetail();
//     initializeEventListeners();
// });

// // ===================================================
// // LOAD PRODUCT DETAIL FROM BACKEND
// // ===================================================
// async function loadDetail() {
//     const id = Number(new URLSearchParams(window.location.search).get("id"));
//     if (!id) {
//         showNotFoundPage();
//         return;
//     }

//     try {
//         const res = await fetch(`${API_BASE}/api/products/${id}/`);
//         if (!res.ok) throw new Error("Product not found");

//         const product = await res.json();
//         currentProduct = product;

//         renderProduct(product);
//         loadRelatedProducts(product.category, product.id);
//         checkFavoriteStatus(product.id);

//     } catch (err) {
//         console.error(err);
//         showNotFoundPage();
//     }
// }

// // ===================================================
// // RENDER PRODUCT
// // ===================================================
// function renderProduct(product) {
//     const detailImage = document.getElementById("detailImage");
//     detailImage.style.opacity = "0";
//     detailImage.src = `${API_BASE}${product.image}`;
//     detailImage.alt = product.name;

//     detailImage.onload = () => {
//         detailImage.style.transition = "opacity 0.5s ease";
//         detailImage.style.opacity = "1";
//     };

//     document.getElementById("detailName").textContent = product.name;
//     document.getElementById("detailPrice").textContent = `$${product.price}`;
//     document.getElementById("detailDesc").textContent = product.description;

//     displayRating(product.rating || 4);

//     const breadcrumb = document.getElementById("breadcrumb");
//     breadcrumb.innerHTML = `
//         <span>Home</span>
//         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
//             <polyline points="9 18 15 12 9 6"/>
//         </svg>
//         <span>${product.category}</span>
//     `;
// }

// // ===================================================
// // RATING
// // ===================================================
// function displayRating(rating) {
//     const ratingElement = document.getElementById("detailRating");
//     const reviewCount = document.getElementById("reviewCount");
//     ratingElement.innerHTML = "";

//     for (let i = 0; i < 5; i++) {
//         const star = document.createElement("span");
//         star.innerHTML = i < rating ? "★" : "☆";
//         star.style.color = i < rating ? "#fbbf24" : "#d1d5db";
//         ratingElement.appendChild(star);
//     }

//     reviewCount.textContent = `(${Math.floor(Math.random() * 400 + 50)} reviews)`;
// }

// // ===================================================
// // QUANTITY
// // ===================================================
// function changeQty(val) {
//     qty = Math.max(1, Math.min(99, qty + val));
//     document.getElementById("qty").value = qty;
// }

// // ===================================================
// // CART
// // ===================================================
// function addToCart() {
//     if (!currentProduct) return;

//     const cart = JSON.parse(localStorage.getItem("cart") || "[]");
//     const index = cart.findIndex(i => i.id === currentProduct.id);

//     if (index > -1) {
//         cart[index].quantity += qty;
//     } else {
//         cart.push({
//             id: currentProduct.id,
//             name: currentProduct.name,
//             price: currentProduct.price,
//             image: currentProduct.image,
//             quantity: qty
//         });
//     }

//     localStorage.setItem("cart", JSON.stringify(cart));
//     showToast(`Added ${qty} ${currentProduct.name} to cart`);
//     qty = 1;
//     document.getElementById("qty").value = 1;
// }

// function orderNow() {
//     addToCart();
//     window.location.href = "/checkout.html";
// }

// // ===================================================
// // FAVORITE
// // ===================================================
// function toggleFavorite() {
//     if (!currentProduct) return;

//     const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
//     isFavorite = !favorites.includes(currentProduct.id);

//     if (isFavorite) {
//         favorites.push(currentProduct.id);
//         showToast("Added to favorites ❤️");
//     } else {
//         const i = favorites.indexOf(currentProduct.id);
//         if (i > -1) favorites.splice(i, 1);
//         showToast("Removed from favorites");
//     }

//     localStorage.setItem("favorites", JSON.stringify(favorites));
// }

// function checkFavoriteStatus(id) {
//     const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
//     isFavorite = favorites.includes(id);
// }

// // ===================================================
// // RELATED PRODUCTS
// // ===================================================
// async function loadRelatedProducts(category, currentId) {
//     try {
//         const res = await fetch(`${API_BASE}/api/products/?category=${category}`);
//         const products = await res.json();

//         const container = document.getElementById("relatedProducts");
//         const related = products.filter(p => p.id !== currentId).slice(0, 4);

//         container.innerHTML = related.map(p => `
//             <div class="related-product-card" onclick="navigateToProduct(${p.id})">
//                 <img src="${API_BASE}${p.image}">
//                 <h3>${p.name}</h3>
//                 <div class="price">$${p.price}</div>
//             </div>
//         `).join("");

//     } catch (err) {
//         console.error(err);
//     }
// }

// function navigateToProduct(id) {
//     window.location.href = `?id=${id}`;
// }

// // ===================================================
// // UI HELPERS
// // ===================================================
// function showNotFoundPage() {
//     document.body.innerHTML = `
//         <div style="text-align:center;margin-top:100px">
//             <h1>😞 Product Not Found</h1>
//             <button onclick="history.back()">Go Back</button>
//         </div>
//     `;
// }

// function showToast(msg) {
//     const toast = document.getElementById("toast");
//     const text = document.getElementById("toastMessage");
//     text.textContent = msg;
//     toast.classList.add("show");
//     setTimeout(() => toast.classList.remove("show"), 3000);
// }

// function initializeEventListeners() {
//     const qtyInput = document.getElementById("qty");
//     if (qtyInput) {
//         qtyInput.addEventListener("input", e => {
//             qty = Math.max(1, Math.min(99, Number(e.target.value)));
//             e.target.value = qty;
//         });
//     }
// }

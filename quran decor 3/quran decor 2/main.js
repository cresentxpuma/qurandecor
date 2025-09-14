// main.js
document.addEventListener("DOMContentLoaded", () => {

  // --- Product listing on index.html ---
  const listContainer = document.getElementById("product-list");
  if (listContainer && typeof products !== "undefined") {
    products.forEach(p => {
      const card = document.createElement("div");
      card.className = "col-xs-6 col-sm-4 col-md-2";
      card.innerHTML = `
        <div class="product-box text-center">
          <img src="${p.img}" class="img-responsive" alt="${p.name}">
          <p class="price">₹${p.price}</p>
          <a href="product.html?pid=${p.id}" class="btn btn-danger btn-sm">Buy Now</a>
        </div>
      `;
      listContainer.appendChild(card);
    });
  }

  // --- Single product page (product.html) ---
  const productContainer = document.getElementById("product-detail");
  if (productContainer && typeof products !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get("pid");
    const product = products.find(item => item.id === pid);

    if (product) {
      productContainer.innerHTML = `
        <div class="row">
          <div class="col-md-6">
            <img src="${product.img}" class="img-responsive" alt="${product.name}">
          </div>
          <div class="col-md-6">
            <h1>${product.name}</h1>
            <p>${product.description}</p>
            <p class="price">₹${product.price}</p>
            <button class="btn btn-danger btn-sm">Buy Now</button>
          </div>
        </div>
      `;
    } else {
      productContainer.textContent = "Product not found.";
    }
  }

});

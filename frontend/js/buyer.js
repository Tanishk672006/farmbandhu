const API = "http://127.0.0.1:5000";

// Load products
async function loadProducts() {
  const res = await fetch(`${API}/api/products`);
  const products = await res.json();

  const container = document.getElementById("products");

  container.innerHTML = products.map(p => `
    <div>
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick='addToCart(${JSON.stringify(p)})'>Add to Cart</button>
    </div>
  `).join("");
}

// Add to cart
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart ✅");
}

// Load when page opens
window.onload = loadProducts;
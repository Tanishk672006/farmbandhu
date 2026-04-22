function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const container = document.getElementById("cartItems");

  container.innerHTML = cart.map(item => `
    <div>
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
    </div>
  `).join("");
}
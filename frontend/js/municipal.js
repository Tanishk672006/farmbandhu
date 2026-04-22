const API = "http://127.0.0.1:5000";

// Load farmers
async function loadFarmers() {
  const res = await fetch(`${API}/api/users`);
  const users = await res.json();

  const container = document.getElementById("farmers");

  container.innerHTML = users.map(u => `
    <p>${u.name} (${u.role})</p>
  `).join("");
}

// AI Fraud Detection
async function checkFraud() {
  const res = await fetch(`${API}/api/ai/fraud`);
  const data = await res.json();

  document.getElementById("fraud").innerText = data.message;
}

window.onload = loadFarmers;
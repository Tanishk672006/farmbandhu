const API = "http://127.0.0.1:5000";

// FIXED: Match HTML function name
async function predictPrice() {
  const crop = document.getElementById("price-crop").value;

  if (!crop) {
    alert("Enter crop name");
    return;
  }

  try {
    const res = await fetch(`${API}/api/ai/price?crop=${crop}`);
    const data = await res.json();

    const resultBox = document.getElementById("price-result");

    resultBox.style.display = "block";
    resultBox.innerHTML = `
      <div>
        Suggested Price: ₹${data.price || 50}
      </div>
    `;

  } catch (error) {
    console.error(error);
    alert("Error fetching price");
  }
}
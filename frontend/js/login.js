const API = "http://127.0.0.1:5000";

async function loginUser() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    console.log(data);

    if (res.ok && data.token) {
      // Save token
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("name", data.user.name);

      alert("Login Successful ✅");

      // Redirect based on role
      if (data.user.role === "farmer") {
        window.location.href = "farmer-dashboard.html";
      } else if (data.user.role === "buyer") {
        window.location.href = "buyer-dashboard.html";
      } else {
        window.location.href = "municipal-dashboard.html";
      }

    } else {
      alert(data.message || "Invalid credentials ❌");
    }

  } catch (error) {
    console.error(error);
    alert("Failed to connect to server ❌");
  }
}
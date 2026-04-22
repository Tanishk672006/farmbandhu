const API = "http://127.0.0.1:5000";

async function signupUser() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const location = document.getElementById("location").value;
  const password = document.getElementById("password").value;

  // get selected role
  const role = document.querySelector(".role.selected")?.dataset.role || "farmer";

  try {
    const res = await fetch(`${API}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        phone,
        email,
        location,
        password,
        role
      })
    });

    const data = await res.json();
    console.log(data);

    if (res.ok) {
      alert("Signup Successful ✅");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Signup failed ❌");
    }

  } catch (error) {
    console.error(error);
    alert("Failed to connect to server ❌");
  }
}
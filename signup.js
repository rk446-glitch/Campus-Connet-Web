const signupForm = document.getElementById("signupForm");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (signupPassword.value !== confirmPassword.value) {
    alert("Passwords do not match. Please re-check.");
    return;
  }

  const fullName = document.getElementById("fullName").value;
  const collegeEmail = document.getElementById("collegeEmail").value;
  const password = signupPassword.value;

  try {
    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: fullName,
        email: collegeEmail,
        password: password
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Account created successfully!");
      signupForm.reset();
      window.location.href = "index.html";
    } else {
      alert(data.message || "Signup failed");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  }
});

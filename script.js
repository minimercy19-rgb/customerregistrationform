function showLogin() {
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function registerUser(event) {
  event.preventDefault();
  let fullname = document.getElementById("fullname").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirm-password").value;

  if (name.split(" ").length < 2) {
    alert("Please enter both first name and last name.");
    return false;
  }
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return false;
  }

  alert("Registration successful! Please login.");
  showLogin();
}

function loginUser(event) {
  event.preventDefault();
  let email = document.getElementById("login-email").value;
  let password = document.getElementById("login-password").value;

  if (email && password) {
    alert("Login successful! Redirecting...");
    window.location.href = "https://example.com/dashboard";
  } else {
    alert("Please enter valid credentials.");
  }
}
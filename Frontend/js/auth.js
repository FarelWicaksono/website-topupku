// Pengelolaan status login sederhana berbasis localStorage
const AUTH_STORAGE_KEY = "sbegamers_user";

function getCurrentUser() {
  const saved = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!saved) {
    return null;
  }
  return JSON.parse(saved);
}

function saveUser(email) {
  const user = { email: email };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.location.href = "index.html";
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

function updateNavAuth() {
  const navLink = document.getElementById("nav-auth-link");
  if (!navLink) {
    return;
  }

  const user = getCurrentUser();
  if (user) {
    navLink.textContent = "Keluar";
    navLink.href = "#";
    navLink.addEventListener("click", function (event) {
      event.preventDefault();
      logout();
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  updateNavAuth();

  // Handler halaman login.html
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = document.getElementById("email").value.trim();
      saveUser(email);
      window.location.href = "cek-pesanan.html";
    });
  }

  const googleBtn = document.getElementById("google-login-btn");
  if (googleBtn) {
    googleBtn.addEventListener("click", function () {
      const message = document.getElementById("login-message");
      message.textContent = "Login Google akan dihubungkan ke backend.";
    });
  }
});

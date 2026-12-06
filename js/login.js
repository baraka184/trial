import { account, getCurrentUser, friendlyError } from "./appwrite.js";
import { setLoading, showError, clearError, bindPasswordToggles } from "./ui.js";

const form = document.getElementById("loginForm");
const errorBox = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");

bindPasswordToggles();

// Already signed in? Skip the form.
getCurrentUser().then((user) => {
  if (user) location.replace("dashboard.html");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError(errorBox);

  const email = form.email.value.trim();
  const password = form.password.value;

  if (!email || !password) {
    showError(errorBox, "Enter your email and password.");
    (email ? form.password : form.email).focus();
    return;
  }

  setLoading(submitBtn, true, "Signing in…");
  try {
    await account.createEmailPasswordSession(email, password);
    location.replace("dashboard.html");
  } catch (err) {
    if (err && err.type === "user_session_already_exists") {
      location.replace("dashboard.html");
      return;
    }
    showError(errorBox, friendlyError(err));
    setLoading(submitBtn, false);
  }
});

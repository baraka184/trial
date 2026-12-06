import { account, ID, getCurrentUser, friendlyError } from "./appwrite.js";
import { setLoading, showError, clearError, bindPasswordToggles } from "./ui.js";

const form = document.getElementById("registerForm");
const errorBox = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");

bindPasswordToggles();

getCurrentUser().then((user) => {
  if (user) location.replace("dashboard.html");
});

function fail(message, field) {
  showError(errorBox, message);
  field.focus();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError(errorBox);

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const confirm = form.confirm.value;

  if (name.length < 2) return fail("Enter your full name.", form.name);
  if (!form.email.checkValidity()) return fail("Enter a valid email address.", form.email);
  if (password.length < 8) return fail("Your password needs at least 8 characters.", form.password);
  if (password !== confirm) return fail("The two passwords don't match.", form.confirm);

  setLoading(submitBtn, true, "Creating account…");
  try {
    await account.create(ID.unique(), email, password, name);
    // Sign the new user in straight away so they land on the dashboard.
    await account.createEmailPasswordSession(email, password);
    location.replace("dashboard.html");
  } catch (err) {
    showError(errorBox, friendlyError(err));
    setLoading(submitBtn, false);
  }
});

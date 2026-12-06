import { account, getCurrentUser, friendlyError } from "./appwrite.js";
import { setLoading } from "./ui.js";

const $ = (id) => document.getElementById(id);

function formatDate(value) {
  if (!value) return "Unknown";
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderUser(user) {
  const displayName = user.name || user.email;
  const firstName = displayName.split(/\s+/)[0];

  // textContent (never innerHTML) so a name can't inject HTML into the page.
  $("greeting").textContent = `Karibu, ${firstName}.`;
  $("topName").textContent = displayName;
  $("userName").textContent = user.name || "Not set";
  $("userEmail").textContent = user.email;
  $("userId").textContent = user.$id;
  $("memberSince").textContent = formatDate(user.registration);

  $("copyId").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(user.$id);
      $("copyId").textContent = "Copied";
      setTimeout(() => ($("copyId").textContent = "Copy"), 1600);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  });
}

function sessionItem(session) {
  const li = document.createElement("li");

  const text = document.createElement("div");
  const title = document.createElement("div");
  title.className = "session__title";
  title.textContent = `${session.clientName || "Browser"} on ${session.osName || "unknown system"}`;
  const meta = document.createElement("div");
  meta.className = "session__meta";
  meta.textContent = `${session.countryName || "Unknown location"}, signed in ${formatDate(session.$createdAt)}`;
  text.append(title, meta);
  li.append(text);

  if (session.current) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = "This device";
    li.append(chip);
  }
  return li;
}

async function loadSessions() {
  const list = $("sessionList");
  try {
    const { sessions } = await account.listSessions();
    sessions.sort((a, b) => Number(b.current) - Number(a.current));
    list.replaceChildren(...sessions.map(sessionItem));
  } catch (err) {
    const li = document.createElement("li");
    li.textContent = friendlyError(err);
    list.replaceChildren(li);
  }
}

async function signOutAndLeave(scope, button, label) {
  setLoading(button, true, label);
  try {
    if (scope === "all") await account.deleteSessions();
    else await account.deleteSession("current");
  } catch {
    /* even if this fails, send the user to the login page */
  }
  location.replace("index.html");
}

async function init() {
  const user = await getCurrentUser();
  if (!user) {
    location.replace("index.html");
    return;
  }

  renderUser(user);
  $("loading").hidden = true;
  $("dash").hidden = false;
  $("logout").hidden = false;
  loadSessions();

  $("logout").addEventListener("click", () =>
    signOutAndLeave("current", $("logout"), "Signing out…")
  );
  $("logoutAll").addEventListener("click", () => {
    if (confirm("Sign out of every device, including this one?")) {
      signOutAndLeave("all", $("logoutAll"), "Signing out…");
    }
  });
}

init();

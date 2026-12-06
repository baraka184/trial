import { Client, Account, ID } from "https://cdn.jsdelivr.net/npm/appwrite@16.0.2/+esm";
import { APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID } from "./config.js";

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
export { ID };

// Returns the logged-in user, or null when nobody is signed in.
export async function getCurrentUser() {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

// Turns Appwrite errors into messages a normal person can act on.
export function friendlyError(err) {
  if (err instanceof TypeError) {
    return "Can't reach the server. Check your internet connection and try again.";
  }
  const code = err && err.code;
  const type = err && err.type;

  if (type === "user_invalid_credentials" || code === 401) {
    return "Incorrect email or password.";
  }
  if (type === "user_already_exists" || code === 409) {
    return "An account with this email already exists. Try signing in instead.";
  }
  if (code === 429) {
    return "Too many attempts. Wait a minute, then try again.";
  }
  if (err && err.message) {
    return err.message;
  }
  return "Something went wrong. Please try again.";
}

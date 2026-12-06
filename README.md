# Mlango: registration and login with Appwrite

A small website with three pages: **register**, **login** and a **dashboard** that only
logged-in users can open. It uses plain HTML, CSS and JavaScript, so there is nothing to
install or build.

```
index.html        login page
register.html     create-account page
dashboard.html    private page (redirects to login if you are not signed in)
css/style.css     all styling
js/config.js      your Appwrite endpoint and Project ID
js/appwrite.js    connects to Appwrite
js/login.js, register.js, dashboard.js, ui.js
```

Do **not** add an Appwrite API key to this project. Browser code only needs the endpoint
and Project ID that are already in `js/config.js`.

## 1. Allow your website in Appwrite (important)

Appwrite blocks websites it does not know. In the Appwrite console:

**Overview > Platforms > Add platform > Web**

- For testing on your computer, add the hostname (jina la tovuti) `localhost`
- If you use VS Code Live Server, also add `127.0.0.1`
- After you publish, add your GitHub hostname too (step 5)

Also check that **Auth > Settings** has *Email/Password* switched on (it is on by default).

## 2. Run it on your computer

Opening the file by double-click will NOT work, because the code uses JavaScript modules.
Use a small local server:

- VS Code: install the *Live Server* extension, right-click `index.html`, then *Open with Live Server*
- or in a terminal inside this folder: `npx serve .`

## 3. Push to GitHub

Inside this folder, in a terminal:

```
git init
git add .
git commit -m "Initial commit - Mlango auth"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Create the empty repository on github.com first (no README, no .gitignore), then copy its URL.

## 4. Put it online with GitHub Pages

In your repo: **Settings > Pages > Build and deployment > Source: Deploy from a branch >
Branch: main, folder: / (root) > Save**.

After about a minute your site is at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## 5. Tell Appwrite about the live site

Add another Web platform in Appwrite with the hostname `YOUR-USERNAME.github.io`
(hostname only: no `https://`, no repo name).

Now open your live link, create an account, and you should land on the dashboard.

## Troubleshooting

| Problem | Likely cause |
|---|---|
| "Failed to fetch" or "Invalid Origin" in the browser console | The hostname is missing from Appwrite Platforms (step 1 or 5) |
| Blank page, red error about modules | You opened the file directly instead of through a server |
| "Incorrect email or password" for a brand-new account | The password was mistyped, or registration failed (check the red message) |
| Page works locally but not online | Step 5 not done yet |

## Rename the app

The name "Mlango" (Swahili for door) appears in the three HTML files. Search and replace it
with your own name. Colors are the variables at the top of `css/style.css`.

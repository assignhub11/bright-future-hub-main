# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

---

## Using a proxy for Google Apps Script (fix CORS)

If you want the contact form to submit via `fetch` from the browser (no iframe fallback) you should deploy a tiny serverless proxy that forwards requests to your Apps Script URL and sets proper CORS headers.

Options included in this repo:

- Netlify function: `netlify/functions/proxy.js` — deploy on Netlify and set `SHEETS_WEBHOOK_URL` to your Apps Script URL in Netlify site settings.
- Vercel API: `api/proxy.ts` — deploy to Vercel and set `SHEETS_WEBHOOK_URL` in Environment Variables.

Steps:
1. Deploy the site to Netlify or Vercel.
2. Set `SHEETS_WEBHOOK_URL` (server env) to your Google Apps Script URL (the same URL you used earlier).
3. After the function is deployed, set `VITE_SHEETS_WEBHOOK_URL` in your local `.env.local` to the proxy URL (e.g. `https://yoursite.netlify.app/.netlify/functions/proxy` or `https://yoursite.vercel.app/api/proxy`).
5. (Local dev helper) Alternatively, you can use a local dev proxy without deploying functions:
   - Add these lines to `.env.local`:
     ```dotenv
     DEV_PROXY_TARGET="https://script.google.com/macros/s/YOUR_DEPLOYED_ID/exec"
     VITE_SHEETS_WEBHOOK_URL="/.netlify/functions/proxy"
     ```
   - Restart the dev server (`npm run dev`). Vite will proxy requests to `/.netlify/functions/proxy` through the `DEV_PROXY_TARGET`.
6. Restart your dev server and test the contact form — `fetch` requests should succeed now.

There are curl examples in `docs/proxy.md` to help test the deployed proxy.


## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

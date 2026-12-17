# Numero Zero — admin & deployment

The restaurant is a Vite + React application, deployed as a single page. Vercel serverless functions under `api/` manage menu editing. Menu contents are stored as **JSON (plain text)** in `public/content/menu.json`, not in a database.

## Required Vercel environment variables
- `ADMIN_PASSWORD`: strong unique password for the restaurant manager.
- `ADMIN_SESSION_SECRET`: a random high-entropy secret, at least 32 characters.
- `GITHUB_MENU_TOKEN`: GitHub fine-grained personal access token, scoped to `giulio02-dev/Numero-Zero`, with **Contents: Read and write** access. Used server-side only.
- `DEEPSEEK_API_KEY`: optional, activates translations of menu descriptions and specifications. Never prefix this with `VITE_`.

Set the variables in Vercel project settings, then redeploy. Admin login is available at `/admin`.

## Menu editing
Open /admin, log in, update dishes, prices or descriptions, and Save. The server updates the versioned `public/content/menu.json` on GitHub (which will also trigger deployment if connected). The homepage reads the current version via `/api/menu` and has a bundled menu fallback. The translation control sends English text to DeepSeek and previews Dutch/Italian results; review and Save separately.

## Photography
Put the six supplied photos in `public/images/` using exactly these names:
- `exterior.jpg` (front-of-house hero)
- `exterior_logo.jpg` (restaurant exterior sign)
- `dish1.jpg`, `dish2.jpg`, `dish3.jpg` (gallery and food shots)
The logo asset is `public/images/mark.jpg` (optional; the application includes an SVG-style circular logo).
Add more restaurant photos later if desired.

## Booking
Booking redirects to the existing Zenchef restaurant ID 374626. Confirm the correct live service URL and its restaurant association with Luigi before public launch. The former browser-storage mock reservation form was removed because it did not actually create restaurant bookings. WhatsApp +31 621480017 is for manual queries only.

## Fonts
Bebas Neue is loaded via Google Fonts. The text stack prefers Akzidenz-Grotesk if legally installed or self-hosted, falling back to Archivo and Arial. Akzidenz-Grotesk is commercial; obtain a webfont license before self-hosting it.

## Pre-launch
Check menu items and prices against Luigi's printed menu; confirm opening hours and booking links; upload original photos; add GDPR/cookie and privacy disclosures where legally needed. Test mobile behavior and admin with deployed serverless functions. Keep API keys in Vercel server settings, never in source or `.env` committed to Git.

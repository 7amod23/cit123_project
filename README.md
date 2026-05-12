# cit123_project

A personal Splitwise-style **iPhone home-screen web app** for tracking travel expenses with friends. No backend, no accounts — everything lives in your phone's browser.

## What's inside

- `index.html`, `styles.css`, `app.js` — the app (single-page, no build step).
- `manifest.webmanifest`, `service-worker.js`, `icons/` — Progressive Web App so iOS can install it to the home screen and it works offline (handy on flights).
- `Hospital_sys.ipynb`, `*.json` — unrelated coursework files (left untouched).

## Features

- Create **trips/groups** with a name, emoji, header colour and date range.
- Add people to a trip and add **expenses split equally** with deterministic rounding (payer absorbs the leftover penny — same behaviour as Splitwise).
- See the **overall balance** across all trips and the **simplified "who owes whom"** per trip.
- **Expense detail** with notes, monthly spending trends bar chart, and edit/delete.
- **Settle up** with one-tap suggestions or a custom payment.
- **Activity** feed across all trips.
- **Account**: currency, your name, export/import JSON backup, clear all data.
- Right-to-left rendering for Arabic/Hebrew member names inside otherwise LTR rows.

## Install on iPhone (recommended)

1. Push this branch and merge to `main`.
2. In the GitHub repo, go to **Settings → Pages**. Set Source to `main` branch, `/ (root)`. Wait ~1 min for the green deploy tick.
3. On your iPhone, open Safari to:
   ```
   https://7amod23.github.io/cit123_project/
   ```
4. Tap the **Share** button → **Add to Home Screen** → **Add**.
5. Launch the app from the home-screen icon. It opens full-screen (no Safari chrome) and works offline once cached.

> iOS Safari only allows "Add to Home Screen" over HTTPS. GitHub Pages provides HTTPS automatically.

## Test locally

```bash
cd /path/to/cit123_project
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in any browser. On the same Wi-Fi, you can also browse to `http://<your-machine-LAN-ip>:8000/` from the iPhone for layout testing — the service worker won't register over plain HTTP, but everything else (UI, balance math, LocalStorage) works.

## Data & privacy

All data lives in your browser's LocalStorage on the device that runs the app. Nothing is sent anywhere. Use **Account → Export backup** to download a JSON file you can keep in iCloud/Files; **Import backup** restores it on another device.

## Tech notes

- Money stored in integer minor units (pence/cents) — no floating-point drift.
- Single LocalStorage key (`splitwise.v1`) holds the full state.
- Hash-based router (`#/groups`, `#/group/:id`, `#/expense/:id`, etc.) so all URLs work under the GitHub Pages subpath.
- Service worker caches the app shell; cache name is versioned so deploying new code invalidates the old shell.

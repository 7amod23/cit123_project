# cit123_project

A personal Splitwise-style **iPhone home-screen web app** for tracking travel expenses with friends. **Everything is one self-contained `index.html` file** — CSS, JavaScript and the home-screen icon are inlined. No backend, no accounts; data lives in your browser's LocalStorage.

## What's inside

- `index.html` — the whole app in a single file.
- `Hospital_sys.ipynb`, `*.json` — unrelated coursework files (left untouched).

## Features

- Create **trips/groups** with a name, emoji, header colour and date range.
- Add people to a trip and add **expenses split equally** with deterministic rounding (matches Splitwise: leftover pence go to the payer first).
- See the **overall balance** across all trips and the **simplified "who owes whom"** per trip.
- **Expense detail** with notes, monthly spending trends bar chart, and edit/delete.
- **Settle up** with one-tap suggestions or a custom payment.
- **Activity** feed across all trips.
- **Account**: currency, your name, export/import JSON backup, clear all data.
- Right-to-left rendering for Arabic/Hebrew member names inside otherwise LTR rows.

## Install on iPhone

1. Open Safari on the iPhone to the hosted URL (e.g. `https://7amod23.github.io/cit123_project/` once GitHub Pages is enabled).
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Launch the app from the home-screen icon — it opens full-screen with no Safari chrome.

> iOS Safari only allows "Add to Home Screen" over HTTPS. GitHub Pages provides HTTPS for free: Settings → Pages → Source: `main` / `/ (root)`.

You can also just double-tap `index.html` to open it locally in any browser to try it out.

## Data & privacy

All data lives in your browser's LocalStorage on the device that runs the app. Nothing is sent anywhere. Use **Account → Export backup** to download a JSON file; **Import backup** restores it.

## Tech notes

- Money stored in integer minor units (pence/cents) — no floating-point drift.
- Single LocalStorage key (`splitwise.v1`) holds the full state.
- Hash-based router so the same file serves every screen.

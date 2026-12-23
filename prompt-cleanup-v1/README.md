# Prompt Cleanup (v1)

A small static web app that turns a messy prompt into a clearer one.

## What it does
- Paste a messy prompt
- Click **Clean up prompt**
- Optional toggles: **Make shorter**, **Make more detailed**, **Make tone professional**
- Copy the cleaned prompt
- Includes a built-in example

## Run / open
No build step and no external APIs.

1. Download or clone this folder.
2. Open `prompt-cleanup-v1/index.html` in any modern browser.

## Files
- `index.html` — page structure
- `styles.css` — styles/responsive layout
- `app.js` — cleanup logic and copy behavior
- `QA.md` — QA checklist/evidence

## Notes
- v1 uses simple local text cleanup rules (not an AI model).
- No secrets, no network calls required.

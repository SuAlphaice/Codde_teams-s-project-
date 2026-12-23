# Autonomous Smoke Test v1

Task folder for COD-48: Autonomous folder workflow smoke test.

Structure (required): index.html, styles.css, app.js, README.md, QA.md

Child tasks created and dispatched:

- UI/UX Designer — Deliverable: `index.html` visual markup. Acceptance: shows heading "Prompt Cleanup — ready for review" and a button labeled "Copy note". Owner: UI_Designer
- Frontend Developer — Deliverable: `app.js` copy behavior and `styles.css`. Acceptance: clicking button copies the heading text to clipboard. Owner: Frontend
- QA Engineer — Deliverable: `QA.md` with pass/fail checks. Acceptance: all checks pass locally. Owner: QA
- Project Manager (publish) — Deliverable: publish folder to test branch `cod/autonomous-smoke-v1-20261223` using authorized helper. Acceptance: branch created and files present in the branch. Owner: PM

Bounded local job card for the UI/UX Designer is in `ui-local-job.card.md`.

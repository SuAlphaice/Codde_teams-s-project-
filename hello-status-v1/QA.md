# QA Checklist — Hello Status v1

Acceptance criteria:

1. The folder exists at /opt/paperclip-data/workspaces/61cecae1-0bc9-42e3-8541-fbbeeea84b70/work/hello-status-v1/ and contains index.html, styles.css, app.js, README.md, QA.md.
2. index.html renders an H1 with exact text: "Hello from Code_Team" and a paragraph with text: "Test branch delivery".
3. The page has a visible button that updates a small log area when clicked (verifies app.js was included).
4. Published to a test branch named cod/hello-status-v1-20261223 and the branch contains the files above.

Manual checks:
- Open index.html in a browser and confirm the heading and paragraph text.
- Click the Stamp button and confirm the log shows a timestamp.

Pass/fail: mark each acceptance criteria as PASS or FAIL and capture screenshots or URLs for evidence.

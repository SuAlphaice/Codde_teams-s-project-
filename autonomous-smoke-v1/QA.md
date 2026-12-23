# QA Checklist — Autonomous Smoke v1

Pass criteria (all must pass):

1. index.html displays the exact heading text: Prompt Cleanup — ready for review
2. Button text is exactly: Copy note
3. Clicking the button copies the heading text to the system clipboard (navigator.clipboard or fallback execCommand).
4. The status element (#status) shows a success message after copy.

How to run locally:

- Open `index.html` in a modern browser and perform the checks above.
- Alternatively, open the page in a local static server (e.g., `python3 -m http.server`) and test.

Record results here with timestamps and tester initials.

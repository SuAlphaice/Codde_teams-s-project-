QA Checklist — ios-data-injector-v1

Acceptance criteria (from issue):
- A Swift/SwiftUI sample app plus a reusable data-based injection layer.
- Structured JSON data drives injected content; source can be swapped (bundled JSON, mock/test data, or a URL).
- Protocol-based injector, error/empty-state handling, unit tests, README explaining interpretation and how to run in Xcode, QA.md with pass/fail and evidence.

Checks (pass/fail):
1. Folder structure present: Sources/, Resources/, Tests/, README.md, QA.md, TASKS.md — PASS if all files exist.
2. Injector protocol exists and has at least two implementations (Bundled + Mock) — PASS if DataInjector + BundledJSONInjector + MockInjector present.
3. Sample JSON exists and decodes into model — PASS if sample_data.json decodes without error (unit test covers this).
4. SwiftUI app consumes an injector and shows empty/error states — PASS if ContentView uses a ViewModel that loads items and exposes empty/error UI.
5. Unit tests exist and assert decoding + error handling — PASS if Tests/InjectorTests contains tests that decode sample_data.json and assert results.

Evidence to attach in issue comment before closing:
- Branch and commit from publish step
- File list published
- Short QA summary: which checks passed and test outputs (unit tests are static files here; runtime evidence: app screenshot or run-log can be produced on request)

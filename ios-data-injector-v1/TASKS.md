Child tasks for ios-data-injector-v1

1) implement-injector
- Deliverable: DataInjector protocol, models, BundledJSONInjector, MockInjector
- Context: core library used by the example app
- Acceptance Criteria: protocol exists and two implementations compile; Bundled implementation decodes sample_data.json
- Constraints: small, idiomatic Swift only
- Out of scope: networking retries, caching
- Dependencies: sample_data.json
- Suggested Owner: developer
- Handoff: push files to work/ios-data-injector-v1/Sources/Injector/

2) example-app
- Deliverable: SwiftUI ContentView + small app entry demonstrating injection
- Context: UX example to show injection driving UI
- Acceptance Criteria: app loads via BundledJSONInjector and renders list or empty/error state
- Constraints: no external services, iOS 15+ SwiftUI
- Dependencies: implement-injector
- Suggested Owner: developer
- Handoff: push files to work/ios-data-injector-v1/Sources/ExampleApp/

3) tests
- Deliverable: XCTest suite asserting decoding, mock behavior, and error decode path
- Acceptance Criteria: tests present that decode sample JSON and assert expected items
- Dependencies: implement-injector, sample_data.json
- Suggested Owner: QA/dev

4) docs-and-qa
- Deliverable: README.md, QA.md
- Acceptance Criteria: README explains interpretation and run steps; QA.md lists checks
- Suggested Owner: Project Manager

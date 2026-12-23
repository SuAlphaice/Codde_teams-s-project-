iOS Data-Based Injector — v1

What this is
- A minimal Swift/SwiftUI sample demonstrating a data-based injector: a protocol-driven layer that loads structured JSON and "injects" content into the UI at runtime.
- Interpretation: "data-based injector" = a pluggable data source (bundle JSON, mock, or remote URL) that the app consumes via a protocol (DataInjector) and maps into view models used by SwiftUI.

Contents
- Sources/: Swift source files for the injector and example SwiftUI app
- Resources/sample_data.json: sample dataset used by the bundled injector
- Tests/: XCTest unit tests for injector decoding and error handling
- TASKS.md: child task list and owners
- QA.md: pass/fail checklist and evidence

How to run in Xcode (quick):
1. Create a new iOS App (SwiftUI) project in Xcode targeting iOS 15+.
2. Add the Sources/ files to the app target (or drag the Sources folder into the project). Add Resources/sample_data.json to the app bundle.
3. Replace the auto-generated ContentView/App with the provided ExampleApp/App.swift and ContentView.swift, or set the app entry to use ContentView and pass an injector (BundledJSONInjector).
4. Build & Run in the simulator. The app will load sample_data.json and render injected cards.

Notes
- Code uses Codable, async/await and a small protocol for DI. The bundled injector is initializable with an explicit URL for testability.
- No network service is required for the sample; a URL-based injector scaffold is provided for extension.

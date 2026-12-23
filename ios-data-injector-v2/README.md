iOS Data Injector v2

Architecture
- DataInjector: protocol-based abstraction for fetching Decodable data.
- Sources: BundleJSONSource (bundled JSON), MockSource (in-memory), URLSource (network).
- SwiftUI App target (minimal) demonstrates error/empty states.

Run & Test
- Build & test from terminal:
  swift test

- Open the SwiftUI App in Xcode:
  In Xcode, choose File → Open and select this folder's Package.swift. Run the DataInjectorApp target.

Notes
- Tests are async XCTest; sample JSON is included as a resource and decoded in tests.

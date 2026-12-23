import XCTest
@testable import DataInjector

final class DataInjectorTests: XCTestCase {

    func testBundleSourceDecodesSampleData() async throws {
        let source = BundleJSONSource()
        let items: [SampleItem] = try await source.fetch([SampleItem].self)
        XCTAssertEqual(items.count, 2)
        XCTAssertEqual(items.first?.name, "Alice")
    }

    func testMockSourceReturnsValue() async throws {
        let expected = [SampleItem(id: 5, name: "Eve")]
        let mock = MockSource(value: expected)
        let items: [SampleItem] = try await mock.fetch([SampleItem].self)
        XCTAssertEqual(items, expected)
    }

    func testMockSourceErrorPropagates() async throws {
        struct Boom: Error {}
        let mock = MockSource<[SampleItem]>(value: nil, error: Boom())
        do {
            _ = try await mock.fetch([SampleItem].self)
            XCTFail("Expected error")
        } catch {
            // success
        }
    }
}

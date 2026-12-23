import Foundation

public enum DataInjectorError: Error {
    case notFound
    case decodingError(Error)
    case networkError(Error)
}

public protocol DataInjector {
    /// Fetch and decode a value of type T from this data source.
    func fetch<T: Decodable>(_ type: T.Type) async throws -> T
}

// Bundle-backed JSON source (reads from bundled resource named "sample_data.json")
public struct BundleJSONSource: DataInjector {
    let bundle: Bundle
    let resourceName: String

    public init(bundle: Bundle = .module, resourceName: String = "sample_data.json") {
        self.bundle = bundle
        self.resourceName = resourceName
    }

    public func fetch<T: Decodable>(_ type: T.Type) async throws -> T {
        guard let url = bundle.url(forResource: resourceName, withExtension: nil) else {
            throw DataInjectorError.notFound
        }
        do {
            let data = try Data(contentsOf: url)
            return try JSONDecoder().decode(T.self, from: data)
        } catch let err as DecodingError {
            throw DataInjectorError.decodingError(err)
        } catch {
            throw DataInjectorError.networkError(error)
        }
    }
}

// Mock source: returns provided value or throws
public struct MockSource<T: Decodable>: DataInjector {
    let value: T?
    let error: Error?

    public init(value: T? = nil, error: Error? = nil) {
        self.value = value
        self.error = error
    }

    public func fetch<U: Decodable>(_ type: U.Type) async throws -> U {
        if let err = error { throw err }
        if let v = value as? U { return v }
        throw DataInjectorError.notFound
    }
}

// URL-backed source
public struct URLSource: DataInjector {
    let url: URL

    public init(url: URL) {
        self.url = url
    }

    public func fetch<T: Decodable>(_ type: T.Type) async throws -> T {
        do {
            let (data, _) = try await URLSession.shared.data(from: url)
            return try JSONDecoder().decode(T.self, from: data)
        } catch let err as DecodingError {
            throw DataInjectorError.decodingError(err)
        } catch {
            throw DataInjectorError.networkError(error)
        }
    }
}

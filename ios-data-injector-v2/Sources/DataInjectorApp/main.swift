import SwiftUI
import DataInjector

@main
struct DataInjectorApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}

struct ContentView: View {
    @State private var items: [SampleItem] = []
    @State private var errorMsg: String?

    var body: some View {
        NavigationView {
            Group {
                if let error = errorMsg {
                    Text("Error: \(error)")
                        .foregroundColor(.red)
                } else if items.isEmpty {
                    Text("No data")
                } else {
                    List(items, id: \.
                        id) { item in
                        Text(item.name)
                    }
                }
            }
            .navigationTitle("Injected Data")
            .task {
                await load()
            }
        }
    }

    func load() async {
        let injector = BundleJSONSource()
        do {
            let decoded: [SampleItem] = try await injector.fetch([SampleItem].self)
            items = decoded
        } catch {
            errorMsg = String(describing: error)
        }
    }
}

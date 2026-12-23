// swift-tools-version:5.7
import PackageDescription

let package = Package(
    name: "DataInjector",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "DataInjector", targets: ["DataInjector"]),
        .executable(name: "DataInjectorApp", targets: ["DataInjectorApp"]),
    ],
    targets: [
        .target(
            name: "DataInjector",
            dependencies: [],
            resources: [.process("Resources")]
        ),
        .executableTarget(
            name: "DataInjectorApp",
            dependencies: ["DataInjector"]
        ),
        .testTarget(
            name: "DataInjectorTests",
            dependencies: ["DataInjector"],
            resources: [.process("TestResources")]
        ),
    ]
)

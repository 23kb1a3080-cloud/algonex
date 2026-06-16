export default function GoPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" alt="Go programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Go Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn Go for fast, reliable systems programming, backend services, and cloud-native development.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Go Basics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Syntax, packages, modules, and `go mod`</li>
              <li>Types, structs, interfaces, and methods</li>
              <li>Error handling and idiomatic patterns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Concurrency</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Goroutines and lightweight concurrency</li>
              <li>Channels, buffered/unbuffered, select statement</li>
              <li>Synchronization and common concurrency patterns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Web & Services</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Building HTTP servers with net/http</li>
              <li>Routing frameworks (Gin, Echo) and middleware</li>
              <li>Microservices patterns and gRPC</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Testing & Tooling</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Writing tests with `testing` package and table tests</li>
              <li>Benchmarking and profiling (pprof)</li>
              <li>Dependency management and CI workflows</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Deployment & Best Practices</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Containerizing Go apps with Docker</li>
              <li>Cross-compilation and static binaries</li>
              <li>Observability and error handling in production</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

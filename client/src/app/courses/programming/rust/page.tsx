export default function RustPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg" alt="Rust programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Rust Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn Rust for safe systems programming, memory-safe concurrency, and high-performance applications.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Rust Fundamentals</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Ownership, borrowing, and lifetimes</li>
              <li>Data types, enums, structs, and pattern matching</li>
              <li>Error handling with Result and Option</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Concurrency & Safety</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Send/Sync traits and thread safety</li>
              <li>Async programming with async/await and Tokio</li>
              <li>Memory safety without garbage collection</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tooling & Ecosystem</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Cargo package manager and crates.io</li>
              <li>Modules, crates, and workspace layouts</li>
              <li>Using and writing crates, FFI basics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Systems & Applications</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Building CLI tools and servers</li>
              <li>Performance tuning and profiling</li>
              <li>Unsafe Rust and when to use it</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Testing & CI</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Unit testing and integration tests with Cargo</li>
              <li>Benchmarking and fuzz testing</li>
              <li>Deploying Rust applications and cross-compilation</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

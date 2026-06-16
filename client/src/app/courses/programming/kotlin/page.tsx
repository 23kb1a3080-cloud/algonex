export default function KotlinPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" alt="Kotlin programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Kotlin Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn Kotlin for modern Android development, concise code, and interoperable JVM applications.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Kotlin Basics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Syntax, null-safety, and type system</li>
              <li>Data classes, extension functions, and lambdas</li>
              <li>Interoperability with Java and the JVM</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Asynchronous Programming</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Coroutines: suspend functions, scopes, and dispatchers</li>
              <li>Structured concurrency and error handling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Mobile & Backend</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Android development with Kotlin</li>
              <li>Server-side frameworks (Ktor, Spring with Kotlin)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tooling & Practices</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Gradle, Kotlin DSL, and build tooling</li>
              <li>Testing with KotlinTest/JUnit and coroutines testing</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

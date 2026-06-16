export default function TypeScriptPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">TypeScript Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn TypeScript for typed JavaScript development, scalable frontend and backend applications, and safer codebases.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Type System</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Basic types, interfaces, and type aliases</li>
              <li>Generics, utility types, and mapped types</li>
              <li>Advanced types: conditional, intersection, and union types</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tooling & Build</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>tsconfig, compiler options, and type checking</li>
              <li>Declaration files and working with JS libraries</li>
              <li>ESLint, Prettier, and build workflows</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Framework Integration</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>TypeScript with React (props, hooks, JSX typing)</li>
              <li>TypeScript with Node.js and backend frameworks</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Best Practices</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Designing types for maintainability</li>
              <li>Incremental adoption and migration strategies</li>
              <li>Testing and type-driven development</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

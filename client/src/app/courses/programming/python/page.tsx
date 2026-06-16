export default function PythonPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Python Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn Python for scripting, automation, data analysis, and backend development with practical examples.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Python Fundamentals</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Variables, data types, and operators</li>
              <li>Control flow: conditionals and loops</li>
              <li>Functions, lambda functions, and modules</li>
              <li>File handling and exception handling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Advanced Language Features</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Object-oriented programming (classes, inheritance)</li>
              <li>Iterators, generators, and decorators</li>
              <li>Context managers and regular expressions</li>
              <li>Async programming, multithreading, multiprocessing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Data & Scientific Stack</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>NumPy for numerical computing</li>
              <li>Pandas for data manipulation</li>
              <li>Matplotlib and visualization tools</li>
              <li>Working with APIs and web data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Web & Automation</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Web frameworks: Django, Flask, FastAPI</li>
              <li>Web scraping and automation</li>
              <li>Building REST APIs and background workers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Testing, Deployment & Tools</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Unit testing with pytest and unittest</li>
              <li>Packaging and virtual environments</li>
              <li>CI/CD basics and containerizing Python apps</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Projects & Practical Exercises</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Automation scripts and CLI tools</li>
              <li>Data analysis pipelines and visualizations</li>
              <li>Web applications and REST services</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

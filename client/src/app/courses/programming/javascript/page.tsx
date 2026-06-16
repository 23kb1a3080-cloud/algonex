export default function JavaScriptPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">JavaScript Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn modern JavaScript for web development, browser APIs, and full-stack applications.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Core Language</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Variables, data types, and operators</li>
              <li>Functions, arrow functions, and closures</li>
              <li>Arrays and objects</li>
              <li>ES6+ features (let/const, template literals, destructuring)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Browser APIs & DOM</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>DOM manipulation and traversal</li>
              <li>Events and event delegation</li>
              <li>Local Storage and Session Storage</li>
              <li>Fetch API and working with JSON</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Asynchronous JavaScript</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Callbacks and the event loop</li>
              <li>Promises and Promise chaining</li>
              <li>Async/Await patterns and error handling</li>
              <li>Error handling and debugging techniques</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Modularity & Advanced Topics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Modules (ES Modules, import/export)</li>
              <li>OOP in JavaScript (prototypes, classes)</li>
              <li>Closures, scopes, and memory considerations</li>
              <li>Arrow functions vs regular functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Networking & APIs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Fetch API and XHR basics</li>
              <li>Working with RESTful services</li>
              <li>Handling CORS and authentication patterns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Practical Topics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Storage APIs (localStorage, sessionStorage)</li>
              <li>Performance and best practices</li>
              <li>Unit testing and browser automation basics</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

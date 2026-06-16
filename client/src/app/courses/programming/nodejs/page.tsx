export default function NodePage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Node.js</h1>
        <p className="text-gray-300 mb-6">Server-side JavaScript runtime and backend development.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Runtime & Modules</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Node.js runtime architecture and the event loop</li>
              <li>CommonJS and ES modules</li> 
              <li>Working with `require`/`import` and package.json</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">File System & Streams</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>fs module: reading/writing files and streams</li>
              <li>Stream types: readable, writable, transform</li>
              <li>Piping, backpressure, and efficient I/O</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Events & Asynchronous Patterns</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>EventEmitter and custom events</li>
              <li>Callbacks, Promises, and async/await in Node.js</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Web Frameworks & Middleware</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Express.js basics: routing and middleware</li>
              <li>Creating reusable middleware and error handling</li>
              <li>Building RESTful APIs and API versioning</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Authentication & Security</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Session-based and token-based authentication</li>
              <li>JWT: issuance, verification, and best practices</li>
              <li>Common security concerns: input validation, rate limiting, CORS, helmet</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Realtime & Deployment</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>WebSockets with Socket.IO and real-time patterns</li>
              <li>Deployment strategies: PM2, Docker, serverless platforms</li>
              <li>Monitoring, logging, and scaling Node apps</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ProgrammingWebPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Web Development</h1>
        <p className="text-gray-300 mb-6">Comprehensive web development learning path inside Programming.</p>

        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Foundations</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>HTML5: semantic markup, accessibility, forms</li>
              <li>CSS3: layout (Flexbox, Grid), responsive design, animations</li>
              <li>JavaScript: core language, DOM, events, ES6+</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Front-end Frameworks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>React.js: components, hooks, routing, state management</li>
              <li>Next.js: SSR/SSG, app router, data fetching, optimization</li>
              <li>Alternatives: Vue.js, Svelte and when to use them</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Back-end & APIs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Node.js & Express: routing, middleware, error handling</li>
              <li>Databases: relational (Postgres) and NoSQL (MongoDB)</li>
              <li>RESTful APIs and GraphQL fundamentals</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">State Management & Data</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Client-state vs server-state; React Query / SWR</li>
              <li>Authentication patterns (sessions, JWT, OAuth)</li>
              <li>File uploads, streaming, and WebSockets for realtime</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Testing & Quality</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Unit and integration testing (Jest, React Testing Library)</li>
              <li>End-to-end testing (Playwright, Cypress)</li>
              <li>Linting, formatting, and CI pipelines</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Performance & SEO</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Performance optimization: code-splitting, image optimization, caching</li>
              <li>SEO basics, meta tags, structured data, accessibility</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Deployment & DevOps</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Containerization with Docker, CI/CD workflows</li>
              <li>Hosting: Vercel, Netlify, Cloud providers (AWS/GCP/Azure)</li>
              <li>Monitoring, logging, and environment management</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Projects & Career</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Portfolio projects: SPA, e-commerce, blog, real-time chat</li>
              <li>Interview prep: system design for web apps, scalability patterns</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

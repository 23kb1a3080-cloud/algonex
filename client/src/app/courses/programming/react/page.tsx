export default function ReactPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">React.js</h1>
        <p className="text-gray-300 mb-6">Modern React development concepts and best practices.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">JSX & Components</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>JSX syntax and expressions</li>
              <li>Functional and class components</li>
              <li>Component composition and props</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">State & Props</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Managing local state with `useState`</li>
              <li>Passing data via props and prop drilling</li>
              <li>Lifting state up and derived state patterns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Hooks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>`useEffect` for side effects and lifecycle</li>
              <li>`useContext` for lightweight global state</li>
              <li>`useReducer` for complex state logic</li>
              <li>Custom hooks for reusable logic</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Routing & Forms</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Client-side routing with React Router</li>
              <li>Controlled vs uncontrolled forms</li>
              <li>Form validation and libraries (Formik, React Hook Form)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">API Calls & Data Fetching</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Fetching data with `fetch` and `axios`</li>
              <li>Stale-while-revalidate and SWR/React Query patterns</li>
              <li>Error handling and loading states</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">State Management</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Context API for app-wide state</li>
              <li>Redux core concepts and Redux Toolkit</li>
              <li>When to choose local state vs global state</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Authentication & Security</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Token-based auth (JWT) flows</li>
              <li>Protecting routes and role-based access</li>
              <li>Secure storage patterns and XSS/CSRF basics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Performance & Testing</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Performance optimization: memoization, code-splitting</li>
              <li>Profiling and avoiding unnecessary re-renders</li>
              <li>Testing with Jest and React Testing Library</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

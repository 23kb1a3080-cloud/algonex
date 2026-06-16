export default function SQLPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">SQL</h1>
        <p className="text-gray-300 mb-6">Relational database fundamentals and SQL query skills.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Database Fundamentals</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Database concepts and architecture</li>
              <li>ER modeling and schema design</li>
              <li>Normalization forms and when to denormalize</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">SQL Language Categories</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>DDL: CREATE, ALTER, DROP</li>
              <li>DML: INSERT, UPDATE, DELETE, SELECT</li>
              <li>DCL: GRANT, REVOKE</li>
              <li>TCL: COMMIT, ROLLBACK, SAVEPOINT</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Querying & Joins</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Basic and advanced SELECT queries</li>
              <li>JOIN types: INNER, LEFT, RIGHT, FULL</li>
              <li>Subqueries, CTEs, and window functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Schema Objects & Indexing</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Views and materialized views</li>
              <li>Indexes and how they affect performance</li>
              <li>Stored procedures, functions, and triggers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Transactions & Concurrency</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>ACID properties</li>
              <li>Transaction isolation levels and locking</li>
              <li>Designing for concurrency and consistency</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Optimization & Maintenance</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Query optimization and explain plans</li>
              <li>Index tuning and statistics</li>
              <li>Backup, restore, and maintenance strategies</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

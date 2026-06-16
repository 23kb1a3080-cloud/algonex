export default function DsaPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn-icons-png.flaticon.com/512/2921/2921821.png" alt="Data Structures and Algorithms" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Data Structures & Algorithms</h1>
        <p className="text-gray-300 text-lg mb-6">
          Build strong foundations in data structures and algorithm design, from arrays and trees to graph traversal and dynamic programming.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Fundamental Data Structures</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Arrays and strings</li>
              <li>Linked lists, stacks, and queues</li>
              <li>Hash tables and maps</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Trees & Graphs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Binary trees, BSTs, AVL, and segment trees</li>
              <li>Graph representations and traversal (BFS/DFS)</li>
              <li>Shortest paths, MSTs, and graph algorithms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Algorithms</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Sorting and searching algorithms</li>
              <li>Greedy algorithms and divide-and-conquer</li>
              <li>Dynamic programming and memoization</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Complexity & Optimization</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Time and space complexity analysis</li>
              <li>Optimizing solutions and trade-offs</li>
              <li>Techniques for competitive programming</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Practice & Interview Prep</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Problem-solving patterns and templates</li>
              <li>Mock interviews and common question patterns</li>
              <li>Project ideas and implementation exercises</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

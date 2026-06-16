export default function CppPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">C++ Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Learn modern C++ with object-oriented design, STL containers, templates, and performance-focused programming.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">C Fundamentals</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Basic syntax, data types, variables</li>
              <li>Control flow: conditionals and loops</li>
              <li>Functions, scope, and recursion</li>
              <li>Memory model and pointers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Object-Oriented Programming (OOP)</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Classes & Objects</li>
              <li>Constructors and Destructors</li>
              <li>Inheritance</li>
              <li>Polymorphism (virtual functions, RTTI)</li>
              <li>Encapsulation and Abstraction</li>
              <li>Friend functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Overloading & Templates</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Function overloading</li>
              <li>Operator overloading</li>
              <li>Function and class templates (generics)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Advanced Language Features</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Namespaces</li>
              <li>Exception handling</li>
              <li>File handling and I/O streams</li>
              <li>Lambda expressions</li>
              <li>Multithreading and concurrency</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">STL (Standard Template Library)</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Vectors</li>
              <li>Lists</li>
              <li>Maps</li>
              <li>Sets</li>
              <li>Iterators, Algorithms, and Functors</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Memory & Modern Practices</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Memory management, RAII</li>
              <li>Smart pointers (unique_ptr, shared_ptr, weak_ptr)</li>
              <li>Modern C++ features (C++11/14/17/20): move semantics, auto, constexpr, ranges, concepts</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Practical Topics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Thread-safety and synchronization primitives</li>
              <li>Performance tuning and profiling</li>
              <li>File & network I/O patterns</li>
              <li>Common design patterns in C++</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Projects & Interview Prep</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Build small projects: CLI tools, data structure implementations</li>
              <li>Practice problems: sorting, searching, graph algorithms</li>
              <li>Common interview topics: memory management, pointers vs references, OOP questions</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

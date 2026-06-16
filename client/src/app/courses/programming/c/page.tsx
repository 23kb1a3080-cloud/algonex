export default function CPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">C Programming</h1>
        <p className="text-gray-300 text-lg mb-8">
          A complete C programming curriculum covering language fundamentals, advanced concepts, data structures, and interview preparation.
        </p>

        <div className="space-y-10 text-gray-200">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction to C</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>History of C</li>
              <li>Features of C</li>
              <li>Applications of C</li>
              <li>Structure of a C Program</li>
              <li>Compilation and Execution Process</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Basic Syntax</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Tokens</li>
              <li>Keywords</li>
              <li>Identifiers</li>
              <li>Variables</li>
              <li>Constants</li>
              <li>Data Types</li>
              <li>Operators</li>
              <li>Expressions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Input and Output</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>printf()</code></li>
              <li><code>scanf()</code></li>
              <li>Format Specifiers</li>
              <li>Escape Sequences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Operators</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Arithmetic Operators</li>
              <li>Relational Operators</li>
              <li>Logical Operators</li>
              <li>Assignment Operators</li>
              <li>Increment & Decrement Operators</li>
              <li>Bitwise Operators</li>
              <li>Conditional (Ternary) Operator</li>
              <li>Comma Operator</li>
              <li><code>sizeof</code> Operator</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Decision Making</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>if</code> Statement</li>
              <li><code>if-else</code> Statement</li>
              <li>Nested <code>if</code></li>
              <li><code>else-if</code> Ladder</li>
              <li><code>switch</code> Statement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Loops</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>for</code> Loop</li>
              <li><code>while</code> Loop</li>
              <li><code>do-while</code> Loop</li>
              <li>Nested Loops</li>
              <li><code>break</code> Statement</li>
              <li><code>continue</code> Statement</li>
              <li><code>goto</code> Statement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Functions</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Function Declaration</li>
              <li>Function Definition</li>
              <li>Function Call</li>
              <li>Return Statement</li>
              <li>Types of Functions</li>
              <li>Recursion</li>
              <li>Call by Value</li>
              <li>Call by Reference</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Arrays</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>One-Dimensional Arrays</li>
              <li>Two-Dimensional Arrays</li>
              <li>Multi-Dimensional Arrays</li>
              <li>Array Operations</li>
              <li>Passing Arrays to Functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Strings</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>String Declaration</li>
              <li>String Initialization</li>
              <li>String Input and Output</li>
              <li>String Handling Functions</li>
              <li><code>strlen()</code></li>
              <li><code>strcpy()</code></li>
              <li><code>strcat()</code></li>
              <li><code>strcmp()</code></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Pointers</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Introduction to Pointers</li>
              <li>Pointer Declaration</li>
              <li>Pointer Arithmetic</li>
              <li>Pointers and Arrays</li>
              <li>Pointers and Functions</li>
              <li>Double Pointers</li>
              <li>Void Pointers</li>
              <li>Function Pointers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Structures</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Defining Structures</li>
              <li>Accessing Structure Members</li>
              <li>Array of Structures</li>
              <li>Nested Structures</li>
              <li>Structures and Functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Unions</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Union Declaration</li>
              <li>Difference Between Structure and Union</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">13. Enumerations (enum)</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Enum Declaration</li>
              <li>Enum Usage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">14. Dynamic Memory Allocation</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>malloc()</code></li>
              <li><code>calloc()</code></li>
              <li><code>realloc()</code></li>
              <li><code>free()</code></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">15. File Handling</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Opening Files</li>
              <li>Reading Files</li>
              <li>Writing Files</li>
              <li>Closing Files</li>
              <li>File Modes</li>
              <li>EOF Handling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">16. Storage Classes</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>auto</code></li>
              <li><code>static</code></li>
              <li><code>register</code></li>
              <li><code>extern</code></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">17. Preprocessor Directives</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>#include</code></li>
              <li><code>#define</code></li>
              <li>Macros</li>
              <li>Conditional Compilation</li>
              <li>Header Files</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">18. Bit Manipulation</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Bitwise Operations</li>
              <li>Bit Masking</li>
              <li>Setting Bits</li>
              <li>Clearing Bits</li>
              <li>Toggling Bits</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">19. Command Line Arguments</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><code>argc</code></li>
              <li><code>argv</code></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">20. Data Structures in C</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Arrays</li>
              <li>Linked Lists</li>
              <li>Stacks</li>
              <li>Queues</li>
              <li>Trees</li>
              <li>Graphs</li>
              <li>Hash Tables</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">21. Searching Algorithms</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Linear Search</li>
              <li>Binary Search</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">22. Sorting Algorithms</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Bubble Sort</li>
              <li>Selection Sort</li>
              <li>Insertion Sort</li>
              <li>Merge Sort</li>
              <li>Quick Sort</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">23. Advanced Concepts</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Memory Management</li>
              <li>Dangling Pointers</li>
              <li>Memory Leaks</li>
              <li>Segmentation Faults</li>
              <li>Function Pointers</li>
              <li>Callback Functions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">24. Mini Projects</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Calculator</li>
              <li>Student Management System</li>
              <li>Library Management System</li>
              <li>Banking System</li>
              <li>Inventory Management System</li>
              <li>Tic Tac Toe Game</li>
              <li>Employee Record System</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">25. Interview Preparation Topics</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Time Complexity Basics</li>
              <li>Pointers vs Arrays</li>
              <li>Structures vs Unions</li>
              <li>Memory Allocation</li>
              <li>Recursion</li>
              <li>String Manipulation</li>
              <li>File Handling</li>
              <li>Common C Programming Questions</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

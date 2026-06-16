export default function JavaPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <div className="mb-8 rounded-3xl overflow-hidden border border-white/10 bg-slate-950/80 flex items-center justify-center">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java programming" className="max-h-64 object-contain" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Java Programming</h1>
        <p className="text-gray-300 text-lg mb-6">
          Master Java fundamentals, object-oriented design, and backend-ready development with real-world examples.
        </p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Java Basics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>JVM, JDK, JRE overview</li>
              <li>Variables, data types, and operators</li>
              <li>Control statements, arrays, and strings</li>
              <li>Basic I/O and exception handling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Object-Oriented Programming</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Classes and Objects</li>
              <li>Constructors and Access Modifiers</li>
              <li>Inheritance, Polymorphism, Abstraction</li>
              <li>Interfaces and Packages</li>
              <li>Encapsulation and design principles</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Core APIs & Language Features</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Exception handling and assertions</li>
              <li>File handling and Streams API</li>
              <li>Lambda expressions and functional interfaces</li>
              <li>Generics and the Collections Framework</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Concurrency & Networking</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Multithreading fundamentals and thread lifecycle</li>
              <li>Synchronization and concurrent utilities (java.util.concurrent)</li>
              <li>JDBC and database connectivity</li>
              <li>Servlets and JSP basics for web apps</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Modern Java Ecosystem</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Spring Framework and Spring Boot</li>
              <li>Hibernate / JPA for ORM</li>
              <li>Building REST APIs and Microservices</li>
              <li>Testing with JUnit and integration testing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Practical Topics & Interview Prep</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Design patterns in Java</li>
              <li>Performance tuning and profiling</li>
              <li>Hands-on projects: web apps, REST services, CLI tools</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

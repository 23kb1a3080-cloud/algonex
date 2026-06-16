export default function Css3Page() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">CSS3</h1>
        <p className="text-gray-300 mb-6">Styling and layout techniques using modern CSS.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Core Concepts</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Selectors, specificity, and cascade</li>
              <li>Box model, margins, padding, and positioning</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Layout</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Flexbox for one-dimensional layouts</li>
              <li>CSS Grid for two-dimensional layouts</li>
              <li>Responsive design and media queries</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Styling & Effects</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Animations, transitions, and transforms</li>
              <li>Custom properties (CSS variables) and functions</li>
              <li>Pseudo-classes and pseudo-elements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tools & Utility Frameworks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Preprocessors (Sass) and PostCSS</li>
              <li>Utility-first frameworks (Tailwind CSS)</li>
              <li>Performance and critical CSS techniques</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

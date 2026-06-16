export default function Html5Page() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">HTML5</h1>
        <p className="text-gray-300 mb-6">Core HTML5 concepts and practical usage for building semantic and accessible web pages.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Document Structure</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>HTML document structure and the DOM</li>
              <li>Semantic elements and accessibility basics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Content & Forms</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Headings, paragraphs, links, images, and lists</li>
              <li>Forms, inputs, validation, and accessibility considerations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Media & Graphics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Audio, video elements, and responsive media</li>
              <li>SVG and Canvas basics for graphics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">SEO & Accessibility</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>SEO-friendly markup, meta tags, and structured data</li>
              <li>ARIA attributes and keyboard navigation</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

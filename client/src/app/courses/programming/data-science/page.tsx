export default function DataSciencePage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Data Science</h1>
        <p className="text-gray-300 mb-6">Core data science skills from statistics to big data tools.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Foundations</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Statistics, probability, and linear algebra essentials</li>
              <li>Data wrangling and cleaning techniques</li>
              <li>Exploratory data analysis and visualization</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tools & Libraries</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>NumPy for numerical computation</li>
              <li>Pandas for data manipulation</li>
              <li>Visualization: Matplotlib, Seaborn, Plotly</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Machine Learning Basics</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Supervised and unsupervised learning</li>
              <li>Model evaluation, cross-validation, and pipelines</li>
              <li>Feature engineering and selection</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Big Data & Deployment</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Working with Spark and distributed data</li>
              <li>Model deployment basics and APIs</li>
              <li>Data storytelling and communicating insights</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

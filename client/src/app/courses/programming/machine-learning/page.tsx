export default function MLPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Machine Learning</h1>
        <p className="text-gray-300 mb-6">Core ML concepts, algorithms, and model evaluation.</p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Data Preprocessing, Feature Engineering</li>
          <li>Supervised & Unsupervised Learning</li>
          <li>Regression, Classification, Clustering</li>
          <li>Model Evaluation & Hyperparameter Tuning</li>
        </ul>
      </div>
    </div>
  );
}

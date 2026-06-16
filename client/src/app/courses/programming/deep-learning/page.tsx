export default function DeepLearningPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Deep Learning</h1>
        <p className="text-gray-300 mb-6">Neural networks, frameworks, and advanced architectures.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Foundations</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Perceptrons, activation functions, and backpropagation</li>
              <li>Loss functions, optimization (SGD, Adam)</li>
              <li>Regularization and generalization techniques</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Architectures</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Convolutional Neural Networks (CNNs)</li>
              <li>Recurrent Neural Networks (RNNs), LSTM, GRU</li>
              <li>Transformers and attention mechanisms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tools & Frameworks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>PyTorch, TensorFlow, and Keras</li>
              <li>Model training, checkpoints, and distributed training</li>
              <li>Experiment tracking and hyperparameter tuning</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Applications & Deployment</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Computer vision, NLP, and sequence modeling</li>
              <li>Generative models: VAEs and GANs</li>
              <li>Serving models and model optimization for production</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

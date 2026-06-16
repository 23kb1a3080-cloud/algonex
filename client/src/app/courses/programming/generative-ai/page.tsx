export default function GenerativeAIPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Generative AI</h1>
        <p className="text-gray-300 mb-6">Foundations of LLMs and generative AI workflows.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Model Foundations</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Transformers, attention, and tokenization</li>
              <li>Pretraining vs fine-tuning and model scaling</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Prompting & Retrieval</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Prompt engineering best practices</li>
              <li>Retrieval-Augmented Generation (RAG) and vector search</li>
              <li>Embeddings and similarity search</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Tools & Frameworks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>LangChain, LlamaIndex, and orchestration libraries</li>
              <li>Deployment options: APIs, containers, and serverless</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Evaluation & Safety</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Metrics for generation quality and robustness</li>
              <li>Bias, safety, and guardrails for LLMs</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

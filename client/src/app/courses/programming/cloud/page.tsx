export default function CloudPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Cloud Computing</h1>
        <p className="text-gray-300 mb-6">Overview of major cloud providers and core services.</p>
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-white mb-2">AWS</h2>
          <ul className="list-disc list-inside text-gray-300">
            <li>IAM, EC2, S3, VPC, RDS, Lambda, CloudWatch, ECS, EKS</li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-white mb-2">Azure</h2>
          <ul className="list-disc list-inside text-gray-300">
            <li>Virtual Machines, Storage, Networking, Azure Functions, AKS, DevOps</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-white mb-2">Google Cloud</h2>
          <ul className="list-disc list-inside text-gray-300">
            <li>Compute Engine, Cloud Storage, GKE, BigQuery</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

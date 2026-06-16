export default function DevOpsPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">DevOps</h1>
        <p className="text-gray-300 mb-6">Practices and tools for modern software delivery.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Core Practices</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Version control with Git and branching strategies</li>
              <li>Automation, CI/CD pipelines and testing</li>
              <li>Infrastructure as Code (Terraform, CloudFormation)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Containers & Orchestration</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Docker basics and image best practices</li>
              <li>Kubernetes architecture, pods, services, and deployments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Monitoring & SRE</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Monitoring, logging, and observability stacks (Prometheus, Grafana, ELK)</li>
              <li>SRE principles, SLIs/SLOs, and incident response</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Security & Deployment</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Secure CI/CD, secrets management, and container security</li>
              <li>Deployment strategies: blue/green, canary, rolling updates</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

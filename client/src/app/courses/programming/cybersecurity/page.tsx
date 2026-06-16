export default function CybersecurityPage() {
  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-12 glass rounded-3xl border border-brand-border">
        <h1 className="text-4xl font-bold text-white mb-4">Cybersecurity</h1>
        <p className="text-gray-300 mb-6">Security fundamentals and practical defensive/offensive topics.</p>
        <div className="space-y-6 mt-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Foundations</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Networking fundamentals and OS basics (Linux)</li>
              <li>Security principles and threat models</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Web & Application Security</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>OWASP Top 10, input validation, and secure design</li>
              <li>Authentication, authorization, and session management</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Offensive & Defensive</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Penetration testing, vulnerability assessment, and tools (Burp, nmap)</li>
              <li>Incident response, forensics, and SIEM basics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-2">Cryptography & Cloud Security</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Cryptographic primitives, TLS, PKI</li>
              <li>Cloud security best practices and identity management</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Plus, Search, Copy, CheckCircle, Trash2, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

const mockCerts = [
  { id: "1", user: "Aryan Singh", email: "aryan@example.com", title: "DSA Mastery", credentialUrl: "ALGO-A1B2C3D4", issuedAt: "2026-05-10", valid: true },
  { id: "2", user: "Priyanka Nair", email: "priya@example.com", title: "System Design Professional", credentialUrl: "ALGO-E5F6G7H8", issuedAt: "2026-05-18", valid: true },
  { id: "3", user: "Vikram Rao", email: "vikram@example.com", title: "Full-Stack Web Development", credentialUrl: "ALGO-I9J0K1L2", issuedAt: "2026-04-22", valid: true },
  { id: "4", user: "Sneha Patel", email: "sneha@example.com", title: "Machine Learning Foundations", credentialUrl: "ALGO-M3N4O5P6", issuedAt: "2026-03-30", valid: false },
  { id: "5", user: "Dev Kumar", email: "dev@example.com", title: "DSA Mastery", credentialUrl: "ALGO-Q7R8S9T0", issuedAt: "2026-06-01", valid: true },
];

export default function AdminCertificateManagement() {
  const [certs, setCerts] = useState(mockCerts);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ userId: "", userName: "", title: "" });
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = certs.filter(
    (c) =>
      c.user.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.credentialUrl.toLowerCase().includes(search.toLowerCase())
  );

  const copyCredential = (credUrl: string) => {
    navigator.clipboard.writeText(credUrl);
    setCopied(credUrl);
    setTimeout(() => setCopied(null), 2000);
    toast.success("Credential ID copied!");
  };

  const revoke = (id: string) => {
    setCerts((prev) => prev.map((c) => (c.id === id ? { ...c, valid: false } : c)));
    toast.success("Certificate revoked");
  };

  const deleteCert = (id: string) => {
    setCerts((prev) => prev.filter((c) => c.id !== id));
    toast.success("Certificate deleted");
  };

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const credentialUrl = `ALGO-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const newCert = {
      id: Date.now().toString(),
      user: form.userName,
      email: "",
      title: form.title,
      credentialUrl,
      issuedAt: new Date().toISOString().split("T")[0],
      valid: true,
    };
    setCerts((prev) => [newCert, ...prev]);
    setShowModal(false);
    setForm({ userId: "", userName: "", title: "" });
    toast.success(`Certificate issued! ID: ${credentialUrl}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>
            Certificate Management
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {certs.length} certificates issued · {certs.filter((c) => c.valid).length} active
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" /> Issue Certificate
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Issued", value: certs.length, color: "text-purple-400", bg: "bg-purple-500/10" },
          { label: "Active", value: certs.filter((c) => c.valid).length, color: "text-green-400", bg: "bg-green-500/10" },
          { label: "Revoked", value: certs.filter((c) => !c.valid).length, color: "text-red-400", bg: "bg-red-500/10" },
        ].map((s) => (
          <div key={s.label} className={`glass rounded-2xl border border-[#1E1E2E] p-4 ${s.bg}`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`font-bold text-2xl ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="glass rounded-2xl border border-[#1E1E2E] p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name, title, or credential ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF] transition-colors"
          />
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-[#1E1E2E] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 border-b border-[#1E1E2E] text-xs text-gray-500 uppercase tracking-wider">
          <span className="col-span-2">Recipient</span>
          <span className="col-span-3">Certificate Title</span>
          <span className="col-span-3">Credential ID</span>
          <span className="col-span-2">Issued On</span>
          <span className="col-span-1 text-center">Status</span>
          <span className="col-span-1 text-center">Actions</span>
        </div>

        <div className="divide-y divide-[#1E1E2E]">
          {filtered.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-4 md:grid-cols-12 gap-3 items-center px-5 py-4 hover:bg-white/[0.02] transition-colors"
            >
              {/* Recipient */}
              <div className="col-span-2 flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {cert.user.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{cert.user}</p>
                  <p className="text-xs text-gray-500 truncate">{cert.email}</p>
                </div>
              </div>

              {/* Title */}
              <div className="hidden md:flex col-span-3 items-center gap-2 min-w-0">
                <Award className="w-4 h-4 text-yellow-400 shrink-0" />
                <span className="text-sm text-gray-300 truncate">{cert.title}</span>
              </div>

              {/* Credential */}
              <div className="hidden md:flex col-span-3 items-center gap-2">
                <code className="text-xs text-brand-primary font-mono bg-[#6C63FF]/10 px-2 py-1 rounded">
                  {cert.credentialUrl}
                </code>
                <button
                  onClick={() => copyCredential(cert.credentialUrl)}
                  className="p-1 text-gray-500 hover:text-white transition-colors"
                  aria-label="Copy credential ID"
                >
                  {copied === cert.credentialUrl ? (
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Date */}
              <div className="hidden md:block col-span-2 text-xs text-gray-400">
                {new Date(cert.issuedAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </div>

              {/* Status */}
              <div className="col-span-1 flex justify-center">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    cert.valid
                      ? "text-green-400 bg-green-500/10"
                      : "text-red-400 bg-red-500/10"
                  }`}
                >
                  {cert.valid ? "Valid" : "Revoked"}
                </span>
              </div>

              {/* Actions */}
              <div className="col-span-1 flex items-center justify-center gap-1">
                <button
                  onClick={() =>
                    window.open(`/certificates/verify/${cert.credentialUrl}`, "_blank")
                  }
                  className="p-1.5 text-gray-400 hover:text-cyan-400 transition-colors"
                  aria-label="View certificate"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
                {cert.valid && (
                  <button
                    onClick={() => revoke(cert.id)}
                    className="p-1.5 text-gray-400 hover:text-yellow-400 transition-colors"
                    aria-label="Revoke certificate"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => deleteCert(cert.id)}
                  className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Delete certificate"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-500 text-sm">
              No certificates found.
            </div>
          )}
        </div>
      </div>

      {/* Issue modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-6 w-full max-w-md"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-yellow-400" />
              </div>
              <h2 className="font-bold text-xl text-white">Issue Certificate</h2>
            </div>

            <form onSubmit={handleIssue} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Recipient Name</label>
                <input
                  type="text"
                  required
                  value={form.userName}
                  onChange={(e) => setForm({ ...form, userName: e.target.value })}
                  placeholder="e.g. Aryan Singh"
                  className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">User ID (optional)</label>
                <input
                  type="text"
                  value={form.userId}
                  onChange={(e) => setForm({ ...form, userId: e.target.value })}
                  placeholder="Prisma user cuid"
                  className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Certificate Title</label>
                <select
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#12121A] border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                >
                  <option value="">Select a certificate</option>
                  <option>DSA Mastery</option>
                  <option>System Design Professional</option>
                  <option>Full-Stack Web Development</option>
                  <option>Machine Learning Foundations</option>
                  <option>Hackathon Champion</option>
                  <option>DevOps & Cloud Engineering</option>
                </select>
              </div>

              <p className="text-xs text-gray-600">
                A unique blockchain-verifiable credential ID will be auto-generated and sent to the user.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 glass border border-[#1E1E2E] text-white text-sm rounded-xl hover:border-[#6C63FF]/40 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
                >
                  Issue Certificate
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

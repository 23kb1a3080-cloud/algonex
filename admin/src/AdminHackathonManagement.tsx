import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Zap, Calendar, Trophy, Users, Edit3, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const mockHackathons = [
  { id: "1", title: "AlgoNexz Season 3 Hackathon", theme: "AI for Social Good", prize: "₹5,00,000", status: "LIVE", participants: 2400, startDate: "2026-06-10", endDate: "2026-06-25" },
  { id: "2", title: "DevSprint — Open Source", theme: "Contribute to Open Source", prize: "₹1,50,000", status: "UPCOMING", participants: 980, startDate: "2026-07-01", endDate: "2026-07-15" },
  { id: "3", title: "FinTech Builders Challenge", theme: "Reimagine Digital Payments", prize: "₹3,00,000", status: "UPCOMING", participants: 1600, startDate: "2026-07-20", endDate: "2026-08-05" },
  { id: "4", title: "AlgoNexz Season 2 Hackathon", theme: "HealthTech Innovation", prize: "₹4,00,000", status: "COMPLETED", participants: 3100, startDate: "2026-03-01", endDate: "2026-03-14" },
];

const statusColors: Record<string, string> = {
  LIVE: "text-green-400 bg-green-500/10 border-green-500/30",
  UPCOMING: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  JUDGING: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
  COMPLETED: "text-gray-400 bg-gray-500/10 border-gray-500/30",
};

export default function AdminHackathonManagement() {
  const [hackathons, setHackathons] = useState(mockHackathons);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", theme: "", prize: "", startDate: "", endDate: "" });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setHackathons((prev) => [
      { id: Date.now().toString(), ...form, status: "UPCOMING", participants: 0 },
      ...prev,
    ]);
    setShowModal(false);
    toast.success("Hackathon created!");
  };

  const changeStatus = (id: string, status: string) => {
    setHackathons((prev) => prev.map((h) => (h.id === id ? { ...h, status } : h)));
    toast.success(`Status updated to ${status}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>Hackathon Management</h1>
          <p className="text-gray-500 text-sm mt-1">{hackathons.length} hackathons</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" /> New Hackathon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {hackathons.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{h.title}</h3>
                  <p className="text-xs text-gray-500">{h.theme}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded border ${statusColors[h.status]}`}>{h.status}</span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4">
              <div className="text-center">
                <Trophy className="w-4 h-4 text-yellow-400 mx-auto mb-1" />
                <p className="text-xs text-yellow-400 font-semibold">{h.prize}</p>
              </div>
              <div className="text-center">
                <Users className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                <p className="text-xs text-gray-300">{h.participants.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <Calendar className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                <p className="text-xs text-gray-500">{h.endDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-[#1E1E2E]">
              {["UPCOMING", "LIVE", "JUDGING", "COMPLETED"].map((s) => (
                <button
                  key={s}
                  onClick={() => changeStatus(h.id, s)}
                  disabled={h.status === s}
                  className={`flex-1 py-1.5 text-xs rounded-lg transition-all ${
                    h.status === s
                      ? "bg-[#6C63FF] text-white"
                      : "bg-white/5 text-gray-400 hover:text-white disabled:opacity-50"
                  }`}
                >
                  {s}
                </button>
              ))}
              <button
                onClick={() => { setHackathons((prev) => prev.filter((x) => x.id !== h.id)); toast.success("Deleted"); }}
                className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                aria-label="Delete hackathon"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-6 w-full max-w-md"
          >
            <h2 className="font-bold text-xl text-white mb-5">Create Hackathon</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              {[
                { key: "title", label: "Title", type: "text" },
                { key: "theme", label: "Theme", type: "text" },
                { key: "prize", label: "Prize Pool", type: "text" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-sm text-gray-400 mb-1.5">{f.label}</label>
                  <input
                    type={f.type}
                    required
                    value={(form as Record<string, string>)[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "startDate", label: "Start Date" },
                  { key: "endDate", label: "End Date" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-sm text-gray-400 mb-1.5">{f.label}</label>
                    <input
                      type="date"
                      required
                      value={(form as Record<string, string>)[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 glass border border-[#1E1E2E] text-white text-sm rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90">Create</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

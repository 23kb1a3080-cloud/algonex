import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit3, Trash2, Code2 } from "lucide-react";
import toast from "react-hot-toast";

const mockProblems = [
  { id: "1", title: "Two Sum", difficulty: "EASY", category: "Arrays", acceptance: 72, published: true, submissions: 48200 },
  { id: "2", title: "Longest Substring Without Repeating Chars", difficulty: "MEDIUM", category: "Sliding Window", acceptance: 58, published: true, submissions: 32100 },
  { id: "3", title: "Merge K Sorted Lists", difficulty: "HARD", category: "Linked Lists", acceptance: 42, published: true, submissions: 18700 },
  { id: "4", title: "Coin Change", difficulty: "MEDIUM", category: "Dynamic Programming", acceptance: 61, published: true, submissions: 28900 },
  { id: "5", title: "Word Ladder", difficulty: "HARD", category: "Graph", acceptance: 38, published: false, submissions: 14300 },
];

const diffColors: Record<string, string> = {
  EASY: "text-green-400 bg-green-500/10 border-green-500/30",
  MEDIUM: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
  HARD: "text-red-400 bg-red-500/10 border-red-500/30",
};

export default function AdminChallengeManagement() {
  const [problems, setProblems] = useState(mockProblems);
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", difficulty: "EASY", category: "" });

  const filtered = problems.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = diffFilter === "ALL" || p.difficulty === diffFilter;
    return matchSearch && matchDiff;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setProblems((prev) => [
      { id: Date.now().toString(), title: form.title, difficulty: form.difficulty, category: form.category, acceptance: 0, published: false, submissions: 0 },
      ...prev,
    ]);
    setShowModal(false);
    setForm({ title: "", difficulty: "EASY", category: "" });
    toast.success("Problem created");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>Challenge Management</h1>
          <p className="text-gray-500 text-sm mt-1">{problems.length} problems</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" /> New Problem
        </button>
      </div>

      <div className="glass rounded-2xl border border-[#1E1E2E] p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF]"
          />
        </div>
        <div className="flex gap-2">
          {["ALL", "EASY", "MEDIUM", "HARD"].map((d) => (
            <button
              key={d}
              onClick={() => setDiffFilter(d)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                diffFilter === d ? "bg-[#6C63FF] text-white" : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl border border-[#1E1E2E] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 border-b border-[#1E1E2E] text-xs text-gray-500 uppercase tracking-wider">
          <span className="col-span-4">Title</span>
          <span className="col-span-2 text-center">Difficulty</span>
          <span className="col-span-2">Category</span>
          <span className="col-span-1 text-center">Accept %</span>
          <span className="col-span-1 text-center">Submissions</span>
          <span className="col-span-1 text-center">Status</span>
          <span className="col-span-1 text-center">Actions</span>
        </div>
        <div className="divide-y divide-[#1E1E2E]">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-4 md:grid-cols-12 gap-3 items-center px-5 py-4 hover:bg-white/[0.02]"
            >
              <div className="col-span-3 md:col-span-4 flex items-center gap-3">
                <Code2 className="w-4 h-4 text-[#6C63FF] shrink-0" />
                <span className="text-sm text-white truncate">{p.title}</span>
              </div>
              <div className="hidden md:flex col-span-2 justify-center">
                <span className={`text-xs px-2 py-0.5 rounded border ${diffColors[p.difficulty]}`}>{p.difficulty}</span>
              </div>
              <div className="hidden md:block col-span-2 text-xs text-gray-400">{p.category}</div>
              <div className="hidden md:block col-span-1 text-center text-sm text-gray-300">{p.acceptance}%</div>
              <div className="hidden md:block col-span-1 text-center text-sm text-gray-400">{p.submissions.toLocaleString()}</div>
              <div className="hidden md:flex col-span-1 justify-center">
                <span className={`text-xs px-2 py-0.5 rounded-full ${p.published ? "text-green-400 bg-green-500/10" : "text-gray-400 bg-gray-500/10"}`}>
                  {p.published ? "Live" : "Draft"}
                </span>
              </div>
              <div className="col-span-1 flex items-center justify-center gap-1">
                <button className="p-1.5 text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Edit problem"><Edit3 className="w-4 h-4" /></button>
                <button
                  onClick={() => { setProblems((prev) => prev.filter((x) => x.id !== p.id)); toast.success("Problem deleted"); }}
                  className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Delete problem"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-6 w-full max-w-md"
          >
            <h2 className="font-bold text-xl text-white mb-5">Create Problem</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Title</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Difficulty</label>
                  <select
                    value={form.difficulty}
                    onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#12121A] border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none"
                  >
                    <option>EASY</option>
                    <option>MEDIUM</option>
                    <option>HARD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Category</label>
                  <input
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    placeholder="e.g. Arrays"
                    className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                  />
                </div>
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

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical, UserCheck, UserX, Shield, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const mockUsers = [
  { id: "1", name: "Aryan Singh", username: "@aryan_codes", email: "aryan@example.com", role: "USER", level: 42, xp: 48200, streak: 120, joined: "2024-01-15", status: "active" },
  { id: "2", name: "Priyanka Nair", username: "@priya_dev", email: "priya@example.com", role: "USER", level: 39, xp: 44700, streak: 95, joined: "2024-02-01", status: "active" },
  { id: "3", name: "Vikram Rao", username: "@vikram_r", email: "vikram@example.com", role: "INSTRUCTOR", level: 36, xp: 41100, streak: 88, joined: "2023-11-20", status: "active" },
  { id: "4", name: "Sneha Patel", username: "@sneha_p", email: "sneha@example.com", role: "USER", level: 34, xp: 38500, streak: 72, joined: "2024-03-10", status: "active" },
  { id: "5", name: "Dev Kumar", username: "@devk", email: "dev@example.com", role: "USER", level: 31, xp: 35200, streak: 65, joined: "2024-04-05", status: "suspended" },
  { id: "6", name: "Ananya Joshi", username: "@ananya_j", email: "ananya@example.com", role: "USER", level: 28, xp: 31800, streak: 58, joined: "2024-05-12", status: "active" },
];

const roleColors: Record<string, string> = {
  USER: "text-gray-400 bg-gray-500/10 border-gray-500/30",
  INSTRUCTOR: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
  ADMIN: "text-purple-400 bg-purple-500/10 border-purple-500/30",
};

export default function AdminUserManagement() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [users, setUsers] = useState(mockUsers);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "ALL" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleAction = (userId: string, action: string) => {
    setActiveMenu(null);
    if (action === "suspend") {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u))
      );
      toast.success("User status updated");
    } else if (action === "delete") {
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      toast.success("User deleted");
    } else if (action === "promote") {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: "INSTRUCTOR" } : u)));
      toast.success("User promoted to Instructor");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>User Management</h1>
          <p className="text-gray-500 text-sm mt-1">{users.length} total users</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl border border-[#1E1E2E] p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF] transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          {["ALL", "USER", "INSTRUCTOR", "ADMIN"].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                roleFilter === r
                  ? "bg-[#6C63FF] text-white"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-[#1E1E2E] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 border-b border-[#1E1E2E] text-xs text-gray-500 uppercase tracking-wider">
          <span className="col-span-3">User</span>
          <span className="col-span-2">Email</span>
          <span className="col-span-1 text-center">Role</span>
          <span className="col-span-1 text-center">Level</span>
          <span className="col-span-2 text-center">XP</span>
          <span className="col-span-1 text-center">Status</span>
          <span className="col-span-1">Joined</span>
          <span className="col-span-1 text-center">Actions</span>
        </div>

        <div className="divide-y divide-[#1E1E2E]">
          {filtered.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-6 md:grid-cols-12 gap-3 items-center px-5 py-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="col-span-3 flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.username}</p>
                </div>
              </div>
              <div className="hidden md:block col-span-2 text-xs text-gray-400 truncate">{user.email}</div>
              <div className="hidden md:flex col-span-1 justify-center">
                <span className={`text-xs px-2 py-0.5 rounded border ${roleColors[user.role]}`}>{user.role}</span>
              </div>
              <div className="hidden md:block col-span-1 text-center text-sm font-medium text-white">{user.level}</div>
              <div className="hidden md:block col-span-2 text-center text-sm gradient-text font-medium">
                {(user.xp / 1000).toFixed(1)}k
              </div>
              <div className="col-span-1 flex justify-center">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  user.status === "active"
                    ? "text-green-400 bg-green-500/10"
                    : "text-red-400 bg-red-500/10"
                }`}>
                  {user.status}
                </span>
              </div>
              <div className="hidden md:block col-span-1 text-xs text-gray-500">
                {new Date(user.joined).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "2-digit" })}
              </div>
              <div className="col-span-1 flex justify-center relative">
                <button
                  onClick={() => setActiveMenu(activeMenu === user.id ? null : user.id)}
                  className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  aria-label="More actions"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                {activeMenu === user.id && (
                  <div className="absolute right-0 top-8 z-20 w-44 glass rounded-xl border border-[#1E1E2E] py-1 shadow-xl">
                    <button
                      onClick={() => handleAction(user.id, "promote")}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Shield className="w-3 h-3" /> Promote to Instructor
                    </button>
                    <button
                      onClick={() => handleAction(user.id, "suspend")}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-yellow-400 hover:bg-white/5 transition-all"
                    >
                      {user.status === "active" ? (
                        <><UserX className="w-3 h-3" /> Suspend User</>
                      ) : (
                        <><UserCheck className="w-3 h-3" /> Unsuspend User</>
                      )}
                    </button>
                    <button
                      onClick={() => handleAction(user.id, "delete")}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-400 hover:bg-white/5 transition-all"
                    >
                      <Trash2 className="w-3 h-3" /> Delete User
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

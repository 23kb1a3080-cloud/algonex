import { motion } from "framer-motion";
import {
  Users, BookOpen, Code2, Trophy, TrendingUp, AlertCircle, CheckCircle, Clock,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";

const stats = [
  { label: "Total Users", value: "52,480", change: "+1,240 this week", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Active Courses", value: "48", change: "+3 this month", icon: BookOpen, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { label: "Problems Solved", value: "1.2M", change: "+45K today", icon: Code2, color: "text-green-400", bg: "bg-green-500/10" },
  { label: "Hackathons Live", value: "3", change: "2 upcoming", icon: Trophy, color: "text-orange-400", bg: "bg-orange-500/10" },
];

const signupData = [
  { day: "Mon", signups: 420 }, { day: "Tue", signups: 380 }, { day: "Wed", signups: 510 },
  { day: "Thu", signups: 460 }, { day: "Fri", signups: 620 }, { day: "Sat", signups: 390 },
  { day: "Sun", signups: 310 },
];

const solveData = [
  { month: "Jan", easy: 4000, medium: 2400, hard: 800 },
  { month: "Feb", easy: 4800, medium: 2600, hard: 950 },
  { month: "Mar", easy: 5200, medium: 3100, hard: 1100 },
  { month: "Apr", easy: 5800, medium: 3400, hard: 1300 },
  { month: "May", easy: 6500, medium: 3800, hard: 1450 },
  { month: "Jun", easy: 7200, medium: 4200, hard: 1600 },
];

const langData = [
  { name: "JavaScript", value: 38, color: "#F7DF1E" },
  { name: "Python", value: 30, color: "#3776AB" },
  { name: "Java", value: 18, color: "#ED8B00" },
  { name: "C++", value: 10, color: "#00599C" },
  { name: "Other", value: 4, color: "#6C63FF" },
];

const recentActivity = [
  { user: "Aryan Singh", action: "Solved Merge K Sorted Lists (Hard)", time: "2m ago", type: "success" },
  { user: "Priya Nair", action: "Enrolled in System Design Course", time: "8m ago", type: "info" },
  { user: "Vikram R.", action: "Registered for Season 3 Hackathon", time: "15m ago", type: "info" },
  { user: "Sneha P.", action: "Certificate issued: DSA Mastery", time: "22m ago", type: "success" },
  { user: "Dev K.", action: "Failed submission on Two Sum", time: "31m ago", type: "warning" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>
          Platform Overview
        </h1>
        <p className="text-gray-500 text-sm mt-1">All systems operational · Last refreshed just now</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-gray-500">{s.label}</p>
              <div className={`p-2 rounded-lg ${s.bg}`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
            </div>
            <p className="font-bold text-2xl text-white">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-green-400" />
              {s.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Signups area chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass rounded-2xl border border-[#1E1E2E] p-5"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Daily Signups — This Week</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={signupData}>
              <defs>
                <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
              <XAxis dataKey="day" tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 8 }}
                labelStyle={{ color: "#fff" }}
              />
              <Area type="monotone" dataKey="signups" stroke="#6C63FF" fill="url(#colorSignups)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Language pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass rounded-2xl border border-[#1E1E2E] p-5"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Submissions by Language</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={langData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {langData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 8 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {langData.map((l) => (
              <div key={l.name} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                <span className="text-gray-400 flex-1">{l.name}</span>
                <span className="text-gray-500">{l.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Problems solved bar + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass rounded-2xl border border-[#1E1E2E] p-5"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Problems Solved by Difficulty</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={solveData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" />
              <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#12121A", border: "1px solid #1E1E2E", borderRadius: 8 }} />
              <Bar dataKey="easy" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="medium" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="hard" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass rounded-2xl border border-[#1E1E2E] p-5"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="mt-0.5 shrink-0">
                  {a.type === "success" ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : a.type === "warning" ? (
                    <AlertCircle className="w-4 h-4 text-yellow-400" />
                  ) : (
                    <Clock className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-white">{a.user}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{a.action}</p>
                  <p className="text-xs text-gray-600">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

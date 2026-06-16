"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Code2, Trophy, Flame, TrendingUp, Award,
  Clock, Target, ChevronRight, Zap, Star
} from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

const user = {
  name: "Aryan Singh",
  username: "@aryan_codes",
  level: 14,
  xp: 12450,
  nextLevelXp: 15000,
  streak: 34,
  rank: 1247,
  solved: 342,
  avatar: "AS",
};

const recentActivity = [
  { type: "solved", title: "Two Sum", difficulty: "Easy", xp: 10, time: "2h ago" },
  { type: "course", title: "Binary Trees — Module 5", xp: 50, time: "5h ago" },
  { type: "hackathon", title: "Season 3 Registration", xp: 25, time: "1d ago" },
  { type: "solved", title: "Merge K Sorted Lists", difficulty: "Hard", xp: 30, time: "2d ago" },
];

const skills = [
  { name: "Arrays", value: 88, fill: "#6C63FF" },
  { name: "Trees", value: 72, fill: "#00D4FF" },
  { name: "DP", value: 54, fill: "#FF6B6B" },
  { name: "Graphs", value: 40, fill: "#FFE66D" },
];

const badges = [
  { name: "30-Day Streak", icon: "🔥", earned: true },
  { name: "DSA Master", icon: "🏆", earned: true },
  { name: "Hackathon Winner", icon: "⚡", earned: false },
  { name: "100 Problems", icon: "💯", earned: true },
  { name: "Top 1000", icon: "🌟", earned: false },
  { name: "Contributor", icon: "🤝", earned: true },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "activity" | "skills">("overview");
  const xpPercent = Math.round((user.xp / user.nextLevelXp) * 100);

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold text-xl shadow-glow-purple">
              {user.avatar}
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-white">
                Welcome back, {user.name.split(" ")[0]}! 👋
              </h1>
              <p className="text-gray-500 text-sm">{user.username} · Level {user.level}</p>
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-medium">{user.streak} day streak</span>
            </div>
            <Link
              href="/challenges/daily"
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
            >
              <Zap className="w-4 h-4" />
              Daily Challenge
            </Link>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "XP Points", value: user.xp.toLocaleString(), icon: Star, color: "text-yellow-400", bg: "from-yellow-500/10 to-transparent" },
            { label: "Problems Solved", value: user.solved, icon: Code2, color: "text-green-400", bg: "from-green-500/10 to-transparent" },
            { label: "Global Rank", value: `#${user.rank.toLocaleString()}`, icon: TrendingUp, color: "text-brand-primary", bg: "from-purple-500/10 to-transparent" },
            { label: "Badges Earned", value: badges.filter(b => b.earned).length, icon: Award, color: "text-cyan-400", bg: "from-cyan-500/10 to-transparent" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`glass rounded-2xl border border-brand-border p-5 bg-gradient-to-br ${s.bg}`}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-gray-500">{s.label}</p>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className={`font-display font-bold text-2xl ${s.color}`}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2/3 */}
          <div className="lg:col-span-2 space-y-6">
            {/* XP Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl border border-brand-border p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400">Level {user.level} → {user.level + 1}</p>
                  <p className="text-xs text-gray-600">{user.nextLevelXp - user.xp} XP to next level</p>
                </div>
                <span className="text-sm font-medium text-brand-primary">{xpPercent}%</span>
              </div>
              <div className="h-3 bg-brand-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercent}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600 mt-2">
                <span>{user.xp.toLocaleString()} XP</span>
                <span>{user.nextLevelXp.toLocaleString()} XP</span>
              </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl border border-brand-border overflow-hidden"
            >
              <div className="flex border-b border-brand-border">
                {(["overview", "activity", "skills"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-medium capitalize transition-all ${
                      activeTab === tab
                        ? "text-white border-b-2 border-brand-primary bg-brand-primary/5"
                        : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {activeTab === "overview" && (
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: BookOpen, label: "Courses In Progress", value: "3", href: "/courses", color: "text-purple-400" },
                      { icon: Target, label: "Problems This Week", value: "12", href: "/challenges", color: "text-cyan-400" },
                      { icon: Trophy, label: "Hackathons Entered", value: "2", href: "/hackathons", color: "text-orange-400" },
                      { icon: Clock, label: "Hours This Week", value: "14.5h", href: "#", color: "text-green-400" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-3 p-4 bg-white/[0.02] hover:bg-white/[0.04] rounded-xl transition-all group"
                      >
                        <item.icon className={`w-8 h-8 ${item.color}`} />
                        <div>
                          <p className="text-xs text-gray-500">{item.label}</p>
                          <p className="font-bold text-white">{item.value}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-600 ml-auto group-hover:text-white transition-colors" />
                      </Link>
                    ))}
                  </div>
                )}

                {activeTab === "activity" && (
                  <div className="space-y-3">
                    {recentActivity.map((a, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          a.type === "solved" ? "bg-green-500/20" : a.type === "course" ? "bg-purple-500/20" : "bg-orange-500/20"
                        }`}>
                          {a.type === "solved" ? (
                            <Code2 className="w-4 h-4 text-green-400" />
                          ) : a.type === "course" ? (
                            <BookOpen className="w-4 h-4 text-purple-400" />
                          ) : (
                            <Zap className="w-4 h-4 text-orange-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">{a.title}</p>
                          <p className="text-xs text-gray-500">{a.time}</p>
                        </div>
                        <span className="text-xs text-green-400 font-medium">+{a.xp} XP</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "skills" && (
                  <div className="space-y-4">
                    {skills.map((s) => (
                      <div key={s.name}>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-300">{s.name}</span>
                          <span className="text-gray-500">{s.value}%</span>
                        </div>
                        <div className="h-2 bg-brand-border rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: s.fill }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right 1/3 */}
          <div className="space-y-6">
            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass rounded-2xl border border-brand-border p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-4">Quick Access</h3>
              <div className="space-y-2">
                {[
                  { label: "Continue DSA Course", href: "/courses/dsa", icon: BookOpen, color: "text-purple-400" },
                  { label: "Daily Challenge", href: "/challenges/daily", icon: Code2, color: "text-cyan-400" },
                  { label: "View Leaderboard", href: "/leaderboard", icon: Trophy, color: "text-yellow-400" },
                  { label: "Ask AlgoBot", href: "/algobot", icon: Zap, color: "text-green-400" },
                ].map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="flex items-center gap-3 p-3 hover:bg-white/[0.04] rounded-xl transition-all group"
                  >
                    <l.icon className={`w-4 h-4 ${l.color}`} />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors flex-1">{l.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="glass rounded-2xl border border-brand-border p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-4">Badges</h3>
              <div className="grid grid-cols-3 gap-3">
                {badges.map((b) => (
                  <div
                    key={b.name}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${
                      b.earned
                        ? "border-brand-primary/30 bg-brand-primary/5"
                        : "border-brand-border opacity-30 grayscale"
                    }`}
                    title={b.name}
                  >
                    <span className="text-2xl">{b.icon}</span>
                    <span className="text-xs text-gray-400 text-center leading-tight">{b.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

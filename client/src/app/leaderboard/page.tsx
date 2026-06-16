"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Flame, Crown, Medal, Search } from "lucide-react";

const leaders = [
  { rank: 1, name: "Aryan Singh", username: "@aryan_codes", xp: 48200, streak: 120, solved: 850, country: "🇮🇳", level: 42 },
  { rank: 2, name: "Priyanka Nair", username: "@priya_dev", xp: 44700, streak: 95, solved: 780, country: "🇮🇳", level: 39 },
  { rank: 3, name: "Vikram Rao", username: "@vikram_r", xp: 41100, streak: 88, solved: 720, country: "🇮🇳", level: 36 },
  { rank: 4, name: "Sneha Patel", username: "@sneha_p", xp: 38500, streak: 72, solved: 680, country: "🇮🇳", level: 34 },
  { rank: 5, name: "Dev Kumar", username: "@devk", xp: 35200, streak: 65, solved: 610, country: "🇮🇳", level: 31 },
  { rank: 6, name: "Ananya Joshi", username: "@ananya_j", xp: 31800, streak: 58, solved: 570, country: "🇮🇳", level: 28 },
  { rank: 7, name: "Karthik M.", username: "@karthik_m", xp: 28400, streak: 50, solved: 520, country: "🇮🇳", level: 25 },
  { rank: 8, name: "Rahul Dev", username: "@rahul_d", xp: 25100, streak: 44, solved: 470, country: "🇮🇳", level: 22 },
  { rank: 9, name: "Meera Singh", username: "@meera_s", xp: 22600, streak: 38, solved: 430, country: "🇮🇳", level: 20 },
  { rank: 10, name: "Rohit Verma", username: "@rohit_v", xp: 19300, streak: 30, solved: 380, country: "🇮🇳", level: 18 },
];

const tabs = ["Global", "This Month", "This Week", "India"];

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("Global");
  const [search, setSearch] = useState("");

  const filtered = leaders.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.username.toLowerCase().includes(search.toLowerCase())
  );

  const rankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
    return <span className="text-sm font-bold text-gray-500">#{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 px-4 py-2 rounded-full text-yellow-400 text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            Global Leaderboard
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Compete. <span className="gradient-text">Rise.</span> Dominate.
          </h1>
          <p className="text-gray-400">Top developers ranked by XP, streak, and problems solved</p>
        </motion.div>

        {/* Top 3 podium */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-end justify-center gap-4 mb-12"
        >
          {/* 2nd */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold text-lg">
              {leaders[1].name.slice(0, 2)}
            </div>
            <p className="text-sm text-white font-medium">{leaders[1].name.split(" ")[0]}</p>
            <div className="w-24 h-20 bg-gray-500/20 border border-gray-500/30 rounded-t-xl flex flex-col items-center justify-center">
              <Medal className="w-6 h-6 text-gray-300" />
              <span className="text-xs text-gray-400 mt-1">{(leaders[1].xp / 1000).toFixed(1)}k XP</span>
            </div>
          </div>
          {/* 1st */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white font-bold text-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                {leaders[0].name.slice(0, 2)}
              </div>
              <Crown className="absolute -top-3 -right-2 w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-white font-bold">{leaders[0].name.split(" ")[0]}</p>
            <div className="w-28 h-28 bg-yellow-500/20 border border-yellow-500/30 rounded-t-xl flex flex-col items-center justify-center">
              <Trophy className="w-7 h-7 text-yellow-400" />
              <span className="text-sm text-yellow-400 font-bold mt-1">{(leaders[0].xp / 1000).toFixed(1)}k XP</span>
            </div>
          </div>
          {/* 3rd */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-lg">
              {leaders[2].name.slice(0, 2)}
            </div>
            <p className="text-sm text-white font-medium">{leaders[2].name.split(" ")[0]}</p>
            <div className="w-24 h-16 bg-orange-500/20 border border-orange-500/30 rounded-t-xl flex flex-col items-center justify-center">
              <Medal className="w-6 h-6 text-orange-400" />
              <span className="text-xs text-orange-400 mt-1">{(leaders[2].xp / 1000).toFixed(1)}k XP</span>
            </div>
          </div>
        </motion.div>

        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex gap-2 glass rounded-xl border border-brand-border p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-brand-primary text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search developers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-brand-surface border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl border border-brand-border overflow-hidden"
        >
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-brand-border text-xs text-gray-500 uppercase tracking-wider">
            <span className="col-span-1">Rank</span>
            <span className="col-span-4">Developer</span>
            <span className="col-span-2 text-center">XP</span>
            <span className="col-span-2 text-center">Streak</span>
            <span className="col-span-2 text-center">Solved</span>
            <span className="col-span-1 text-center">Level</span>
          </div>

          <div className="divide-y divide-brand-border">
            {filtered.map((leader, i) => (
              <motion.div
                key={leader.rank}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-12 gap-4 items-center px-5 py-4 hover:bg-white/[0.02] transition-colors ${
                  leader.rank <= 3 ? "bg-gradient-to-r from-yellow-500/5 to-transparent" : ""
                }`}
              >
                <div className="col-span-1 flex justify-center">
                  {rankIcon(leader.rank)}
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br ${
                    leader.rank === 1 ? "from-yellow-500 to-orange-600" :
                    leader.rank === 2 ? "from-gray-400 to-gray-600" :
                    leader.rank === 3 ? "from-orange-500 to-red-600" :
                    "from-brand-primary to-brand-secondary"
                  }`}>
                    {leader.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{leader.name} {leader.country}</p>
                    <p className="text-xs text-gray-500 truncate">{leader.username}</p>
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <span className="text-sm font-bold gradient-text">{(leader.xp / 1000).toFixed(1)}k</span>
                </div>
                <div className="col-span-2 flex items-center justify-center gap-1 text-orange-400">
                  <Flame className="w-3 h-3" />
                  <span className="text-sm font-medium">{leader.streak}</span>
                </div>
                <div className="col-span-2 text-center text-sm text-gray-300">{leader.solved}</div>
                <div className="col-span-1 text-center">
                  <span className="text-xs px-2 py-1 bg-brand-primary/20 text-brand-primary rounded-full">{leader.level}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

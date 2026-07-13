"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Trophy, ArrowRight, Flame } from "lucide-react";

const leaders = [
  { rank: 1, name: "Aryan Singh", xp: 48200, streak: 120, badge: "🏆", country: "🇮🇳" },
  { rank: 2, name: "Priyanka Nair", xp: 44700, streak: 95, badge: "🥈", country: "🇮🇳" },
  { rank: 3, name: "Vikram Rao", xp: 41100, streak: 88, badge: "🥉", country: "🇮🇳" },
  { rank: 4, name: "Sneha Patel", xp: 38500, streak: 72, badge: "⭐", country: "🇮🇳" },
  { rank: 5, name: "Dev Kumar", xp: 35200, streak: 65, badge: "⭐", country: "🇮🇳" },
  { rank: 6, name: "Ananya Joshi", xp: 31800, streak: 58, badge: "⭐", country: "🇮🇳" },
  { rank: 7, name: "Karthik M.", xp: 28400, streak: 50, badge: "⭐", country: "🇮🇳" },
];

export default function LeaderboardPreview() {
  return (
    <section className="py-20 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-80 shrink-0"
          >
            <span className="text-sm font-medium text-yellow-600 uppercase tracking-widest">Leaderboard</span>
            <h2 className="font-display font-bold text-4xl text-gray-900 mt-2 mb-4">
              Where Do You <span className="gradient-text">Rank?</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Earn XP by solving problems, completing courses, and winning hackathons. Compete globally and climb to the top.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Global Rank", value: "#1,247" },
                { label: "XP Points", value: "12,450" },
                { label: "Day Streak", value: "34 🔥" },
                { label: "Problems Solved", value: "342" },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">{s.label}</p>
                  <p className="font-display font-bold text-lg text-gray-900">{s.value}</p>
                </div>
              ))}
            </div>
            <Link
              href="/leaderboard"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium rounded-xl hover:opacity-90 transition-all w-fit"
            >
              <Trophy className="w-4 h-4" />
              Full Leaderboard <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200 bg-gray-50">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium text-gray-700">Top Coders — This Month</span>
              </div>
              <div className="divide-y divide-gray-100">
                {leaders.map((l, i) => (
                  <motion.div
                    key={l.rank}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className={`flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors ${
                      l.rank <= 3 ? "bg-yellow-50" : ""
                    }`}
                  >
                    <span className="w-8 text-center text-lg">{l.badge}</span>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {l.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800">
                        {l.name} <span>{l.country}</span>
                      </p>
                      <p className="text-xs text-gray-400">{l.xp.toLocaleString()} XP</p>
                    </div>
                    <div className="flex items-center gap-1 text-orange-400 text-sm">
                      <Flame className="w-4 h-4" />
                      <span>{l.streak}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

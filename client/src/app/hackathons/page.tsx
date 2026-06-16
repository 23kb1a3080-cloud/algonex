"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Calendar, Users, Trophy, ArrowRight, Clock, Search } from "lucide-react";

const hackathons = [
  {
    id: 1, title: "AlgoNexz Season 3 Hackathon", theme: "AI for Social Good",
    description: "Build AI-powered solutions that make a real difference in society. Open to all developers — solo or team.",
    prize: "₹5,00,000", participants: 2400, daysLeft: 8, status: "live",
    tags: ["AI", "ML", "Web"], color: "from-purple-600 to-pink-700",
    startDate: "Jun 10, 2026", endDate: "Jun 25, 2026", maxTeam: 4,
  },
  {
    id: 2, title: "DevSprint — Open Source", theme: "Contribute to Open Source",
    description: "Pick an open-source project, make meaningful contributions, and get recognized by the community.",
    prize: "₹1,50,000", participants: 980, daysLeft: 15, status: "upcoming",
    tags: ["Open Source", "Community"], color: "from-cyan-600 to-blue-700",
    startDate: "Jul 1, 2026", endDate: "Jul 15, 2026", maxTeam: 2,
  },
  {
    id: 3, title: "FinTech Builders Challenge", theme: "Reimagine Digital Payments",
    description: "Design and build the future of digital payments for India's growing fintech ecosystem.",
    prize: "₹3,00,000", participants: 1600, daysLeft: 22, status: "upcoming",
    tags: ["FinTech", "Blockchain", "UPI"], color: "from-orange-600 to-red-700",
    startDate: "Jul 20, 2026", endDate: "Aug 5, 2026", maxTeam: 4,
  },
  {
    id: 4, title: "HealthTech Innovation Sprint", theme: "Digital Health for Bharat",
    description: "Solve India's most pressing healthcare challenges through technology and innovation.",
    prize: "₹4,00,000", participants: 3100, daysLeft: 0, status: "completed",
    tags: ["HealthTech", "ML"], color: "from-green-600 to-emerald-700",
    startDate: "Mar 1, 2026", endDate: "Mar 14, 2026", maxTeam: 4,
  },
];

const statusConfig = {
  live: { label: "🔴 Live Now", color: "text-green-400 bg-green-500/20 border-green-500/40" },
  upcoming: { label: "⏳ Upcoming", color: "text-blue-400 bg-blue-500/20 border-blue-500/40" },
  completed: { label: "✅ Completed", color: "text-gray-400 bg-gray-500/20 border-gray-500/40" },
};

export default function HackathonsPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = hackathons.filter((h) => {
    const matchFilter = filter === "all" || h.status === filter;
    const matchSearch =
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.theme.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <span className="text-sm font-medium text-brand-accent uppercase tracking-widest">Hackathons</span>
          <h1 className="font-display font-bold text-5xl text-white mt-3 mb-4">
            Build. Win. <span className="gradient-text-accent">Get Noticed.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Compete for real prize pools, connect with industry mentors, and land direct job offers through
            Algonexz hackathons. Solo or team — everyone is welcome.
          </p>

          {/* Prize total */}
          <div className="flex items-center justify-center gap-8 mt-8">
            {[
              { label: "Total Prize Pool", value: "₹13,50,000" },
              { label: "Active Hackathons", value: "3" },
              { label: "Participants", value: "8,080+" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display font-bold text-2xl gradient-text">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search hackathons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-surface border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
            />
          </div>
          <div className="flex gap-2">
            {["all", "live", "upcoming", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                  filter === f
                    ? "bg-brand-primary text-white"
                    : "glass border border-brand-border text-gray-400 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="space-y-6">
          {filtered.map((h, i) => {
            const sc = statusConfig[h.status as keyof typeof statusConfig];
            return (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group glass rounded-2xl border border-brand-border hover:border-brand-primary/40 overflow-hidden transition-all"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Color band */}
                  <div className={`md:w-48 h-32 md:h-auto bg-gradient-to-br ${h.color} flex items-center justify-center shrink-0`}>
                    <Zap className="w-12 h-12 text-white/30" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${sc.color}`}>
                            {sc.label}
                          </span>
                          {h.tags.map((t) => (
                            <span key={t} className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                              {t}
                            </span>
                          ))}
                        </div>
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-primary transition-colors">
                          {h.title}
                        </h3>
                        <p className="text-brand-secondary text-sm mt-0.5">Theme: {h.theme}</p>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-400 justify-end">
                          <Trophy className="w-5 h-5" />
                          <span className="font-display font-bold text-xl">{h.prize}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">Prize Pool</p>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-5 leading-relaxed">{h.description}</p>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-brand-primary" />
                        <span>{h.participants.toLocaleString()} registered</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-brand-secondary" />
                        <span>{h.startDate} → {h.endDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span>Max {h.maxTeam} per team</span>
                      </div>
                      {h.status === "live" && (
                        <div className="flex items-center gap-1.5 text-orange-400">
                          <Clock className="w-4 h-4" />
                          <span>{h.daysLeft} days left</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="md:w-48 flex flex-row md:flex-col items-center justify-center gap-3 p-5 border-t md:border-t-0 md:border-l border-brand-border bg-white/[0.01]">
                    {h.status !== "completed" ? (
                      <>
                        <Link
                          href={`/hackathons/${h.id}`}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all whitespace-nowrap"
                        >
                          {h.status === "live" ? "Join Now" : "Register"}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/hackathons/${h.id}`}
                          className="text-sm text-gray-400 hover:text-white transition-colors"
                        >
                          View Details
                        </Link>
                      </>
                    ) : (
                      <Link
                        href={`/hackathons/${h.id}`}
                        className="flex items-center gap-2 px-5 py-2.5 glass border border-brand-border text-white text-sm font-medium rounded-xl hover:border-brand-primary/50 transition-all"
                      >
                        See Results
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <Zap className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No hackathons found. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}

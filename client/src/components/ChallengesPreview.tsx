"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Code2, ArrowRight, CheckCircle, Clock, Zap } from "lucide-react";

const problems = [
  { id: 1, title: "Two Sum",                                     difficulty: "Easy",   category: "Arrays",            acceptance: 72, solved: true  },
  { id: 2, title: "Longest Substring Without Repeating Chars",   difficulty: "Medium", category: "Sliding Window",     acceptance: 58, solved: false },
  { id: 3, title: "Merge K Sorted Lists",                        difficulty: "Hard",   category: "Linked Lists",       acceptance: 42, solved: false },
  { id: 4, title: "Coin Change",                                  difficulty: "Medium", category: "Dynamic Programming",acceptance: 61, solved: true  },
  { id: 5, title: "Word Ladder",                                  difficulty: "Hard",   category: "Graph",              acceptance: 38, solved: false },
];

const diffStyle: Record<string, string> = {
  Easy:   "text-green-700 bg-green-100 border-green-200",
  Medium: "text-yellow-700 bg-yellow-100 border-yellow-200",
  Hard:   "text-red-700 bg-red-100 border-red-200",
};

const perks = [
  "Browser-based IDE with 20+ languages",
  "Real-time test case execution",
  "Hints, solutions & discussions",
  "Daily challenge with streak rewards",
  "XP points on every solve",
];

export default function ChallengesPreview() {
  return (
    <section className="py-20 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-14 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-80 shrink-0"
          >
            <span className="text-sm font-medium text-brand-accent uppercase tracking-widest">Challenges</span>
            <h2 className="font-display font-bold text-4xl text-gray-900 mt-2 mb-4">
              Sharpen Your <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              1,200+ coding problems across all difficulty levels. Solve daily
              challenges, earn XP, and build interview-ready confidence.
            </p>

            <ul className="space-y-3 mb-8">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="flex gap-3">
              <Link
                href="/challenges"
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all"
              >
                Browse All <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/challenges/daily"
                className="flex items-center gap-2 px-5 py-3 border border-gray-300 text-gray-700 text-sm font-semibold rounded-xl hover:border-brand-primary hover:text-brand-primary transition-all"
              >
                <Clock className="w-4 h-4 text-brand-secondary" /> Daily
              </Link>
            </div>
          </motion.div>

          {/* Right — table */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              {/* Table header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-gray-50">
                <span className="text-sm font-semibold text-gray-900">Problem Set</span>
                <div className="flex gap-2">
                  {[["Easy","green","480"],["Med","yellow","520"],["Hard","red","200"]].map(([l,c,n]) => (
                    <span key={l} className={`text-xs px-2 py-0.5 rounded-full border text-${c}-400 bg-${c}-500/10 border-${c}-500/20`}>
                      {l}: {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-gray-100">
                {problems.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group cursor-pointer"
                  >
                    {/* Status */}
                    <div className="w-5 shrink-0">
                      {p.solved
                        ? <CheckCircle className="w-5 h-5 text-green-500" />
                        : <div className="w-5 h-5 rounded-full border-2 border-gray-300" />}
                    </div>

                    {/* Title */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/challenges/${p.id}`}
                        className="text-sm font-medium text-gray-700 group-hover:text-brand-primary transition-colors line-clamp-1"
                      >
                        {p.id}. {p.title}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{p.category}</p>
                    </div>

                    {/* Acceptance */}
                    <span className="hidden sm:block text-xs text-gray-400 shrink-0">
                      {p.acceptance}%
                    </span>

                    {/* Difficulty */}
                    <span className={`text-xs px-2 py-0.5 rounded border shrink-0 ${diffStyle[p.difficulty]}`}>
                      {p.difficulty}
                    </span>

                    {/* Solve icon */}
                    <Code2 className="w-4 h-4 text-gray-300 group-hover:text-brand-primary transition-colors shrink-0" />
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50">
                <span className="text-xs text-gray-500">Showing 5 of 1,200+ problems</span>
                <Link
                  href="/challenges"
                  className="flex items-center gap-1 text-xs text-brand-primary hover:text-brand-secondary transition-colors"
                >
                  View all <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

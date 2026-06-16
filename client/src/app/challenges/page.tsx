"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Filter, CheckCircle, Code2, Clock, Users } from "lucide-react";

const problems = [
  { id: 1, title: "Two Sum", difficulty: "Easy", category: "Arrays", acceptance: 72, solved: true, tags: ["Hash Map"] },
  { id: 2, title: "Add Two Numbers", difficulty: "Medium", category: "Linked Lists", acceptance: 55, solved: false, tags: ["Linked List"] },
  { id: 3, title: "Longest Substring Without Repeating Chars", difficulty: "Medium", category: "Sliding Window", acceptance: 58, solved: false, tags: ["Sliding Window", "String"] },
  { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", category: "Binary Search", acceptance: 37, solved: false, tags: ["Binary Search"] },
  { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", category: "DP", acceptance: 63, solved: true, tags: ["DP", "String"] },
  { id: 6, title: "Zigzag Conversion", difficulty: "Medium", category: "String", acceptance: 47, solved: false, tags: ["String"] },
  { id: 7, title: "Reverse Integer", difficulty: "Medium", category: "Math", acceptance: 52, solved: true, tags: ["Math"] },
  { id: 8, title: "String to Integer (atoi)", difficulty: "Medium", category: "String", acceptance: 41, solved: false, tags: ["String"] },
  { id: 9, title: "Palindrome Number", difficulty: "Easy", category: "Math", acceptance: 79, solved: true, tags: ["Math"] },
  { id: 10, title: "Regular Expression Matching", difficulty: "Hard", category: "DP", acceptance: 29, solved: false, tags: ["DP", "Recursion"] },
  { id: 11, title: "Container With Most Water", difficulty: "Medium", category: "Two Pointers", acceptance: 61, solved: false, tags: ["Two Pointers"] },
  { id: 12, title: "Integer to Roman", difficulty: "Medium", category: "Math", acceptance: 69, solved: false, tags: ["Math", "String"] },
];

const difficulties = ["All", "Easy", "Medium", "Hard"];
const categories = ["All", "Arrays", "Linked Lists", "DP", "Binary Search", "Graph", "String", "Math", "Two Pointers", "Sliding Window"];

const diffColors = {
  Easy: "text-green-400 bg-green-500/10 border-green-500/30",
  Medium: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
  Hard: "text-red-400 bg-red-500/10 border-red-500/30",
};

export default function ChallengesPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = problems.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficulty === "All" || p.difficulty === difficulty;
    const matchCat = category === "All" || p.category === category;
    return matchSearch && matchDiff && matchCat;
  });

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display font-bold text-4xl text-white mb-2">
            Code <span className="gradient-text">Challenges</span>
          </h1>
          <p className="text-gray-400">1,200+ problems to sharpen your skills and crack interviews</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl border border-brand-border p-5 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search problems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    difficulty === d
                      ? "bg-brand-primary text-white"
                      : "glass border border-brand-border text-gray-400 hover:text-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-3 flex-wrap">
            <Filter className="w-4 h-4 text-gray-500 self-center" />
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  category === c
                    ? "bg-brand-secondary/20 text-brand-secondary border border-brand-secondary/40"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Problem table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl border border-brand-border overflow-hidden"
        >
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-brand-border text-xs text-gray-500 uppercase tracking-wider">
            <span className="col-span-1">Status</span>
            <span className="col-span-5">Title</span>
            <span className="col-span-2">Difficulty</span>
            <span className="col-span-2">Category</span>
            <span className="col-span-1">Accept</span>
            <span className="col-span-1">Solve</span>
          </div>

          <div className="divide-y divide-brand-border">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="grid grid-cols-6 md:grid-cols-12 gap-4 items-center px-5 py-4 hover:bg-white/[0.02] transition-colors group"
              >
                <div className="col-span-1">
                  {p.solved ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-brand-border" />
                  )}
                </div>
                <div className="col-span-4 md:col-span-5 min-w-0">
                  <Link
                    href={`/challenges/${p.id}`}
                    className="text-sm font-medium text-gray-200 group-hover:text-brand-primary transition-colors line-clamp-1"
                  >
                    {p.id}. {p.title}
                  </Link>
                  <div className="flex gap-1 mt-1">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs text-gray-600 bg-white/5 px-1.5 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <span className={`text-xs px-2 py-1 rounded border ${diffColors[p.difficulty as keyof typeof diffColors]}`}>
                    {p.difficulty}
                  </span>
                </div>
                <div className="hidden md:block col-span-2 text-xs text-gray-500">
                  {p.category}
                </div>
                <div className="hidden md:block col-span-1 text-xs text-gray-500">
                  {p.acceptance}%
                </div>
                <div className="col-span-1 md:col-span-1">
                  <Link
                    href={`/challenges/${p.id}`}
                    className="flex items-center justify-center w-8 h-8 bg-brand-primary/10 hover:bg-brand-primary/20 rounded-lg transition-all"
                    aria-label={`Solve ${p.title}`}
                  >
                    <Code2 className="w-4 h-4 text-brand-primary" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-gray-500">
              No problems found. Try different filters.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

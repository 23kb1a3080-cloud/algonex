"use client";

import { motion } from "framer-motion";
import { Code2, Trophy, BookOpen, Zap, Bot, Award, Users, TrendingUp } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Cinematic 3D Courses",
    description: "Interactive courses with immersive 3D visualizations, making complex algorithms intuitive and engaging.",
    color: "from-purple-500 to-indigo-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
  },
  {
    icon: Code2,
    title: "Live Code Challenges",
    description: "Browser-based IDE with real-time execution, test cases, and instant feedback across 20+ languages.",
    color: "from-cyan-500 to-blue-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
  },
  {
    icon: Zap,
    title: "Hackathons & Contests",
    description: "Monthly hackathons with real prize pools, industry mentors, and direct recruitment pipelines.",
    color: "from-orange-500 to-red-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
  },
  {
    icon: Bot,
    title: "AlgoBot AI Mentor",
    description: "Personalized AI tutor that identifies your weak spots, suggests problems, and explains solutions step by step.",
    color: "from-green-500 to-emerald-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
  },
  {
    icon: Award,
    title: "Industry Certificates",
    description: "Blockchain-verified certificates recognized by 300+ companies across India and globally.",
    color: "from-yellow-500 to-amber-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
  },
  {
    icon: Trophy,
    title: "Gamified Learning",
    description: "XP points, streaks, badges, levels, and a global leaderboard that makes learning addictive.",
    color: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]",
  },
  {
    icon: Users,
    title: "Developer Community",
    description: "Forums, study groups, peer code reviews, and live sessions with industry experts every week.",
    color: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
  },
  {
    icon: TrendingUp,
    title: "Career Launchpad",
    description: "Resume builder, mock interviews, company referrals, and direct job placements through our hiring network.",
    color: "from-teal-500 to-cyan-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(20,184,166,0.3)]",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-brand-primary uppercase tracking-widest">Platform Features</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mt-3 mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Level Up</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            From beginner to job-ready in one platform. No subscriptions needed to start.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-brand-primary/30 cursor-pointer transition-all duration-300 hover:shadow-lg ${f.glow}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

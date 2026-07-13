"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Calendar, Users, Trophy, ArrowRight } from "lucide-react";

const hackathons = [
  {
    id: 1,
    title: "AlgoNexz Season 3",
    theme: "AI for Social Good",
    prize: "₹5,00,000",
    participants: 2400,
    daysLeft: 8,
    status: "live",
    tags: ["AI", "ML", "Web"],
    color: "from-purple-600 to-pink-700",
    endDate: "Jun 25, 2026",
  },
  {
    id: 2,
    title: "DevSprint — Open Source",
    theme: "Contribute to Open Source",
    prize: "₹1,50,000",
    participants: 980,
    daysLeft: 15,
    status: "upcoming",
    tags: ["Open Source"],
    color: "from-cyan-600 to-blue-700",
    endDate: "Jul 15, 2026",
  },
  {
    id: 3,
    title: "FinTech Builders Challenge",
    theme: "Reimagine Digital Payments",
    prize: "₹3,00,000",
    participants: 1600,
    daysLeft: 22,
    status: "upcoming",
    tags: ["FinTech", "Blockchain"],
    color: "from-orange-600 to-red-700",
    endDate: "Aug 5, 2026",
  },
];

export default function HackathonsPreview() {
  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-sm font-medium text-brand-accent uppercase tracking-widest">Hackathons</span>
            <h2 className="font-display font-bold text-4xl text-gray-900 mt-2">
              Build. Win. <span className="gradient-text-accent">Get Noticed.</span>
            </h2>
            <p className="text-gray-500 mt-2">
              Compete for real prize pools and direct job offers.
            </p>
          </div>
          <Link
            href="/hackathons"
            className="hidden md:flex items-center gap-2 text-sm text-brand-primary hover:text-brand-secondary transition-colors whitespace-nowrap"
          >
            All hackathons <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hackathons.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-brand-primary/40 overflow-hidden transition-all hover:shadow-lg flex flex-col"
            >
              {/* Colour band */}
              <div className={`relative h-28 bg-gradient-to-br ${h.color} p-5 flex flex-col justify-between`}>
                <div className="flex items-center justify-between">
                  <Zap className="w-5 h-5 text-white/70" />
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    h.status === "live"
                      ? "bg-green-500 text-white"
                      : "bg-white/20 text-white"
                  }`}>
                    {h.status === "live" ? "🔴 Live" : "Upcoming"}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-white/60 mb-1">Theme: {h.theme}</p>
                  <div className="flex gap-1 flex-wrap">
                    {h.tags.map((t) => (
                      <span key={t} className="text-xs bg-black/30 text-white/80 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-brand-primary transition-colors">
                  {h.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                  <span className="flex items-center gap-1 text-yellow-400 font-medium">
                    <Trophy className="w-4 h-4" />{h.prize}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />{h.participants.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />{h.daysLeft}d left
                  </span>
                </div>

                <Link
                  href={`/hackathons/${h.id}`}
                  className="mt-auto block text-center py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-all"
                >
                  {h.status === "live" ? "Join Now" : "Register Free"}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/hackathons" className="inline-flex items-center gap-2 text-brand-primary text-sm">
            All hackathons <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

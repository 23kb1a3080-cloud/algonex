"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-glow-purple pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-primary/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl border border-brand-primary/20 p-10 md:p-14 shadow-glow-purple"
        >
          <div className="inline-flex items-center gap-2 bg-brand-primary/20 text-brand-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Free to start — no credit card needed
          </div>

          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 leading-tight">
            Your Developer Journey
            <br />
            <span className="gradient-text">Starts Today</span>
          </h2>

          <p className="text-gray-400 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Join 50,000+ developers already levelling up on Algonexz.
            Free courses, daily challenges, and real career opportunities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold rounded-xl shadow-glow-purple hover:opacity-90 hover:scale-[1.02] transition-all"
            >
              Create Free Account
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/challenges"
              className="px-8 py-4 glass border border-brand-border text-white font-bold rounded-xl hover:border-brand-primary/50 transition-all"
            >
              Explore Challenges
            </Link>
          </div>

          <p className="mt-6 text-xs text-gray-600">
            No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

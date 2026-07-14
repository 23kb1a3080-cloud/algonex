"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aditya Verma",
    role: "SDE at Google India",
    text: "Algonexz's DSA course helped me go from zero to cracking Google in 6 months. The visualizations make complex algorithms click instantly.",
    rating: 5,
    avatar: "AV",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    name: "Meera Krishnan",
    role: "Backend Engineer at Flipkart",
    text: "The hackathons are gold. I won Season 2 and got a direct interview call from Flipkart. No resume needed — just results.",
    rating: 5,
    avatar: "MK",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Rohan Gupta",
    role: "Full-Stack Dev at Razorpay",
    text: "The code challenges here are top-notch. The browser-based IDE with instant feedback across 20+ languages made my daily practice so much easier.",
    rating: 5,
    avatar: "RG",
    gradient: "from-orange-500 to-red-600",
  },
  {
    name: "Shruti Desai",
    role: "ML Engineer at Ola",
    text: "The certificate I earned here is on my LinkedIn and I get recruiter messages weekly. It's genuinely recognized by Indian companies.",
    rating: 5,
    avatar: "SD",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    name: "Nikhil Jain",
    role: "Final Year, IIT Bombay",
    text: "The streak system is addictive in the best way. I've been solving problems daily for 80+ days and it's genuinely improved my placement prep.",
    rating: 5,
    avatar: "NJ",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    name: "Preethi Sundar",
    role: "Systems Engineer at Microsoft",
    text: "I was skeptical but the System Design course here is better than anything I found on YouTube. Live examples, diagrams, everything.",
    rating: 5,
    avatar: "PS",
    gradient: "from-violet-500 to-purple-600",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-brand-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-brand-primary uppercase tracking-widest">Testimonials</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Developers Who <span className="gradient-text">Made It</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            50,000+ developers trust Algonexz for their career growth. Here&apos;s what they say.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl border border-brand-border p-6 hover:border-brand-primary/30 transition-all relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-brand-primary/10" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

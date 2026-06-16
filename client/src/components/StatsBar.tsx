"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 50000, suffix: "+", label: "Learners" },
  { value: 1200,  suffix: "+", label: "Problems" },
  { value: 300,   suffix: "+", label: "Hiring Partners" },
  { value: 98,    suffix: "%", label: "Placement Rate" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  const display = count >= 1000
    ? `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}K`
    : count;

  return (
    <span ref={ref} className="font-display font-bold text-3xl gradient-text">
      {display}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-brand-surface border-y border-brand-border py-10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <CountUp target={s.value} suffix={s.suffix} />
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

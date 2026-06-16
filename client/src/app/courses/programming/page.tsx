"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Code2, Cpu, Terminal, Cloud, Activity, Search } from "lucide-react";

const languages = [
  { label: "C", href: "/courses/programming/c", icon: Code2, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { label: "C++", href: "/courses/programming/cpp", icon: Cpu, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { label: "Java", href: "/courses/programming/java", icon: Terminal, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { label: "JavaScript", href: "/courses/programming/javascript", icon: Code2, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { label: "TypeScript", href: "/courses/programming/typescript", icon: Terminal, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { label: "Python", href: "/courses/programming/python", icon: Cloud, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { label: "Go", href: "/courses/programming/go", icon: Activity, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
  { label: "Rust", href: "/courses/programming/rust", icon: Cpu, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg" },
  { label: "Kotlin", href: "/courses/programming/kotlin", icon: Cloud, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
  { label: "HTML5", href: "/courses/programming/html5", icon: Code2, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { label: "CSS3", href: "/courses/programming/css3", icon: Cpu, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { label: "Web Development", href: "/courses/programming/web", icon: Cloud, image: "https://cdn-icons-png.flaticon.com/512/906/906324.png" },
  { label: "React.js", href: "/courses/programming/react", icon: Terminal, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { label: "Node.js", href: "/courses/programming/nodejs", icon: Code2, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { label: "SQL", href: "/courses/programming/sql", icon: Activity, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { label: "Machine Learning", href: "/courses/programming/machine-learning", icon: Cloud, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { label: "Deep Learning", href: "/courses/programming/deep-learning", icon: Activity, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  { label: "Generative AI", href: "/courses/programming/generative-ai", icon: Cpu, image: "https://cdn-icons-png.flaticon.com/512/4718/4718227.png" },
  { label: "Data Science", href: "/courses/programming/data-science", icon: Cloud, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { label: "Cybersecurity", href: "/courses/programming/cybersecurity", icon: Activity, image: "https://cdn-icons-png.flaticon.com/512/2910/2910795.png" },
  { label: "Cloud Computing", href: "/courses/programming/cloud", icon: Code2, image: "https://cdn-icons-png.flaticon.com/512/3003/3003982.png" },
  { label: "DevOps", href: "/courses/programming/devops", icon: Cpu, image: "https://cdn-icons-png.flaticon.com/512/3092/3092323.png" },
  { label: "Data Structures & Algorithms", href: "/courses/programming/dsa", icon: Activity, image: "https://cdn-icons-png.flaticon.com/512/2921/2921821.png" },
];

export default function ProgrammingPage() {
  const [query, setQuery] = useState("");
  const filteredLanguages = languages.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-brand-darker pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center py-12">
          <span className="text-sm font-medium text-brand-secondary uppercase tracking-widest">Programming</span>
          <h1 className="font-display font-bold text-5xl text-white mt-3 mb-4">
            Learn core programming languages and DSA fundamentals
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose a language or topic to begin your journey with hands-on examples, practice problems, and career-ready learning paths.
          </p>
        </div>

        <div className="glass rounded-3xl border border-brand-border p-6 mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search languages or topics..."
              className="w-full pl-12 pr-4 py-4 rounded-3xl bg-slate-950/80 border border-brand-border text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary transition-all"
            />
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLanguages.map((item) => {
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group bg-white/3 rounded-2xl border border-white/10 overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1"
              >
                <div className="relative h-44 w-full bg-slate-800">
                  <img src={item.image} alt={item.label} className="w-full h-full object-cover" />
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between text-sm text-gray-300 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-green-400">▲ 84k</div>
                      <div className="bg-white/5 px-2 py-0.5 rounded-md">⭐ 4.7</div>
                    </div>
                    <div className="text-gray-400">Beginner to Advanced</div>
                  </div>

                  <h3 className="text-lg font-semibold text-white">{item.label} Training</h3>
                  <p className="text-sm text-gray-400 mt-2 h-12 overflow-hidden">Explore core concepts, hands-on examples and practice paths for {item.label}.</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-xs text-gray-400">Provider</div>
                      <div className="px-2 py-1 text-xs bg-slate-700 rounded">Algonexz</div>
                    </div>

                    <div className="text-right">
                      <div className="text-xl font-bold text-white">₹14999</div>
                      <div className="text-sm text-gray-400 line-through">₹22999</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-white/6 bg-slate-900">
                  <button className="w-full px-4 py-2 bg-transparent text-green-400 border border-green-400 rounded hover:bg-green-500/10 transition-all">Explore</button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

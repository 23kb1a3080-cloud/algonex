"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Clock, Star, Search, ArrowRight, Terminal,
  Code2, Cpu, Trophy, Rocket, Zap, Sparkles,
  ChevronDown, ChevronUp, Filter, GraduationCap,
  Briefcase, Brain, Layers, ArrowUpRight
} from "lucide-react";

/* ────────────────────────────────────────────
   Course data – 6 categories, 31 courses
   ──────────────────────────────────────────── */

type Level = "Beginner" | "Intermediate" | "Advanced";

interface Course {
  id: number;
  title: string;
  description: string;
  level: Level;
  duration: string;
  skills: string[];
  gradient: string;
  icon: string;
  free: boolean;
}

interface Category {
  key: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  iconColor: string;
  gradient: string;
  courses: Course[];
}

const categories: Category[] = [
  /* ── 1. Programming Fundamentals ── */
  {
    key: "fundamentals",
    title: "Programming Fundamentals",
    subtitle: "Build a rock-solid foundation in the languages that power the tech world",
    icon: Code2,
    iconColor: "text-violet-400",
    gradient: "from-violet-600 to-purple-700",
    courses: [
      {
        id: 1,
        title: "C Programming",
        description: "Master procedural programming with C — pointers, memory management, file I/O, and low-level system concepts every engineer needs.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["Pointers", "Memory Mgmt", "File I/O", "Structures"],
        gradient: "from-blue-500 to-indigo-600",
        icon: "C",
        free: true,
      },
      {
        id: 2,
        title: "C++ Programming",
        description: "Learn object-oriented and systems programming with C++ — STL, templates, OOP, and competitive coding essentials.",
        level: "Beginner",
        duration: "10 weeks",
        skills: ["OOP", "STL", "Templates", "Memory Safety"],
        gradient: "from-indigo-500 to-blue-600",
        icon: "C++",
        free: true,
      },
      {
        id: 3,
        title: "Java Programming",
        description: "Build robust applications with Java — from core syntax and OOP to collections, multithreading, and enterprise patterns.",
        level: "Beginner",
        duration: "10 weeks",
        skills: ["OOP", "Collections", "Multithreading", "JVM"],
        gradient: "from-orange-500 to-red-600",
        icon: "Jv",
        free: true,
      },
      {
        id: 4,
        title: "Python Programming",
        description: "The most versatile language — from scripting and automation to data science and web development, Python does it all.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["Scripting", "Libraries", "OOP", "Automation"],
        gradient: "from-yellow-500 to-green-600",
        icon: "Py",
        free: true,
      },
      {
        id: 5,
        title: "JavaScript Programming",
        description: "The language of the web — master ES6+, async programming, DOM manipulation, and modern JS for full-stack development.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["ES6+", "Async/Await", "DOM", "Modules"],
        gradient: "from-amber-500 to-yellow-600",
        icon: "JS",
        free: true,
      },
    ],
  },

  /* ── 2. Core Computer Science ── */
  {
    key: "core-cs",
    title: "Core Computer Science",
    subtitle: "Essential CS theory every engineering student must master for academics, GATE, and interviews",
    icon: GraduationCap,
    iconColor: "text-cyan-400",
    gradient: "from-cyan-600 to-blue-700",
    courses: [
      {
        id: 6,
        title: "Data Structures",
        description: "Arrays, linked lists, trees, graphs, heaps, hash maps — visualize and implement every data structure from scratch.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["Arrays", "Trees", "Graphs", "Hash Maps"],
        gradient: "from-emerald-500 to-teal-600",
        icon: "DS",
        free: true,
      },
      {
        id: 7,
        title: "Algorithms",
        description: "Sorting, searching, dynamic programming, greedy, divide & conquer — master the algorithms that drive tech interviews.",
        level: "Intermediate",
        duration: "14 weeks",
        skills: ["DP", "Greedy", "Graph Algo", "Sorting"],
        gradient: "from-teal-500 to-cyan-600",
        icon: "Al",
        free: false,
      },
      {
        id: 8,
        title: "Object-Oriented Programming (OOP)",
        description: "Encapsulation, inheritance, polymorphism, abstraction — design clean, maintainable software with SOLID principles.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["Inheritance", "Polymorphism", "SOLID", "Design"],
        gradient: "from-sky-500 to-blue-600",
        icon: "OO",
        free: true,
      },
      {
        id: 9,
        title: "Database Management Systems (DBMS)",
        description: "SQL, normalization, ER models, transactions, indexing — build and optimize relational databases from the ground up.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["SQL", "Normalization", "ER Models", "Indexing"],
        gradient: "from-blue-500 to-indigo-600",
        icon: "DB",
        free: false,
      },
      {
        id: 10,
        title: "Operating Systems",
        description: "Process management, memory management, file systems, deadlocks — understand the software that runs everything.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Processes", "Memory", "File Systems", "Scheduling"],
        gradient: "from-slate-500 to-gray-600",
        icon: "OS",
        free: false,
      },
      {
        id: 11,
        title: "Computer Networks",
        description: "TCP/IP, OSI model, routing, HTTP, DNS, sockets — learn how the internet actually works, layer by layer.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["TCP/IP", "HTTP", "DNS", "Sockets"],
        gradient: "from-indigo-500 to-violet-600",
        icon: "CN",
        free: false,
      },
      {
        id: 12,
        title: "Software Engineering",
        description: "SDLC, agile, testing, UML, design patterns — engineering practices that separate coders from software engineers.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Agile", "Testing", "UML", "CI/CD"],
        gradient: "from-purple-500 to-fuchsia-600",
        icon: "SE",
        free: false,
      },
    ],
  },

  /* ── 3. Interview & Placement Preparation ── */
  {
    key: "interview",
    title: "Interview & Placement Preparation",
    subtitle: "Crack coding rounds, ace aptitude tests, and land offers at top companies",
    icon: Trophy,
    iconColor: "text-yellow-400",
    gradient: "from-yellow-600 to-orange-700",
    courses: [
      {
        id: 13,
        title: "Data Structures & Algorithms (DSA)",
        description: "The definitive DSA course — 500+ problems, pattern-based learning, and company-wise preparation tracks.",
        level: "Intermediate",
        duration: "16 weeks",
        skills: ["Arrays", "Trees", "Graphs", "DP", "Strings"],
        gradient: "from-amber-500 to-orange-600",
        icon: "DSA",
        free: true,
      },
      {
        id: 14,
        title: "Competitive Programming",
        description: "Train for Codeforces, CodeChef, and ICPC — advanced algorithms, number theory, and contest strategies.",
        level: "Advanced",
        duration: "12 weeks",
        skills: ["Number Theory", "Graphs", "DP", "Game Theory"],
        gradient: "from-red-500 to-rose-600",
        icon: "CP",
        free: false,
      },
      {
        id: 15,
        title: "Problem Solving",
        description: "Systematic problem-solving frameworks — break down any challenge with structured thinking and pattern recognition.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["Patterns", "Logic", "Decomposition", "Abstraction"],
        gradient: "from-orange-500 to-red-600",
        icon: "PS",
        free: true,
      },
      {
        id: 16,
        title: "Aptitude for Placements",
        description: "Quantitative, logical, and verbal aptitude — master the first round filter at every mass recruiter and FAANG company.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["Quantitative", "Logical", "Verbal", "Puzzles"],
        gradient: "from-yellow-500 to-amber-600",
        icon: "Ap",
        free: true,
      },
      {
        id: 17,
        title: "Coding Interview Preparation",
        description: "Mock interviews, behavioral questions, system design overview — complete prep for SDE roles at product companies.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Mock Interviews", "Behavioral", "System Design", "Resume"],
        gradient: "from-rose-500 to-pink-600",
        icon: "CI",
        free: false,
      },
      {
        id: 18,
        title: "LeetCode Practice Series",
        description: "Curated LeetCode problems sorted by pattern — two pointers, sliding window, BFS/DFS, and 15 more core patterns.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["Two Pointers", "Sliding Window", "BFS/DFS", "Binary Search"],
        gradient: "from-orange-400 to-amber-600",
        icon: "LC",
        free: true,
      },
    ],
  },

  /* ── 4. Advanced Programming ── */
  {
    key: "advanced",
    title: "Advanced Programming",
    subtitle: "Level up with modern languages and advanced paradigms used in industry",
    icon: Rocket,
    iconColor: "text-rose-400",
    gradient: "from-rose-600 to-red-700",
    courses: [
      {
        id: 19,
        title: "Advanced Java",
        description: "Spring Boot, JPA/Hibernate, microservices with Java, JVM internals, and enterprise application architecture.",
        level: "Advanced",
        duration: "12 weeks",
        skills: ["Spring Boot", "Hibernate", "JVM Internals", "Microservices"],
        gradient: "from-red-500 to-orange-600",
        icon: "AJ",
        free: false,
      },
      {
        id: 20,
        title: "Advanced Python",
        description: "Decorators, generators, metaclasses, async Python, performance optimization, and Pythonic design patterns.",
        level: "Advanced",
        duration: "10 weeks",
        skills: ["Decorators", "Asyncio", "Metaclasses", "Profiling"],
        gradient: "from-green-500 to-emerald-600",
        icon: "AP",
        free: false,
      },
      {
        id: 21,
        title: "C# and .NET",
        description: "Build enterprise apps with C# and .NET — ASP.NET Core, LINQ, Entity Framework, and cloud-native development.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["ASP.NET Core", "LINQ", "Entity Framework", "Azure"],
        gradient: "from-purple-500 to-violet-600",
        icon: "C#",
        free: false,
      },
      {
        id: 22,
        title: "Go (Golang)",
        description: "Concurrent, fast, and simple — build scalable backend services, CLI tools, and cloud infrastructure with Go.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Goroutines", "Channels", "Interfaces", "Concurrency"],
        gradient: "from-cyan-500 to-sky-600",
        icon: "Go",
        free: false,
      },
      {
        id: 23,
        title: "Rust Programming",
        description: "Memory-safe systems programming — ownership, lifetimes, zero-cost abstractions, and blazing-fast performance.",
        level: "Advanced",
        duration: "12 weeks",
        skills: ["Ownership", "Lifetimes", "Traits", "Concurrency"],
        gradient: "from-orange-500 to-red-700",
        icon: "Rs",
        free: false,
      },
      {
        id: 24,
        title: "Kotlin Programming",
        description: "Modern Android development and server-side — null safety, coroutines, Jetpack Compose, and Kotlin DSLs.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Coroutines", "Null Safety", "Compose", "DSLs"],
        gradient: "from-violet-500 to-purple-600",
        icon: "Kt",
        free: false,
      },
    ],
  },

  /* ── 5. Development-Oriented Programming ── */
  {
    key: "development",
    title: "Development-Oriented Programming",
    subtitle: "Bridge the gap between coding skills and real-world software development",
    icon: Briefcase,
    iconColor: "text-emerald-400",
    gradient: "from-emerald-600 to-green-700",
    courses: [
      {
        id: 25,
        title: "Backend Development with Java",
        description: "Build production REST APIs with Spring Boot — authentication, database integration, deployment, and testing.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["Spring Boot", "REST APIs", "JWT Auth", "Deploy"],
        gradient: "from-emerald-500 to-teal-600",
        icon: "BJ",
        free: false,
      },
      {
        id: 26,
        title: "Python for Automation",
        description: "Automate the boring stuff — web scraping, file handling, task scheduling, and building CLI tools with Python.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["Scraping", "Selenium", "CLI Tools", "Scheduling"],
        gradient: "from-green-500 to-lime-600",
        icon: "PA",
        free: true,
      },
      {
        id: 27,
        title: "API Development",
        description: "Design and build RESTful & GraphQL APIs — authentication, rate limiting, documentation, and versioning.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["REST", "GraphQL", "Auth", "Documentation"],
        gradient: "from-teal-500 to-emerald-600",
        icon: "AP2",
        free: false,
      },
      {
        id: 28,
        title: "Microservices Fundamentals",
        description: "Decompose monoliths into microservices — service discovery, API gateways, event-driven architecture, and Docker.",
        level: "Advanced",
        duration: "10 weeks",
        skills: ["Docker", "API Gateway", "Event-Driven", "Decomposition"],
        gradient: "from-lime-500 to-green-600",
        icon: "MS",
        free: false,
      },
      {
        id: 29,
        title: "Design Patterns",
        description: "Singleton, Factory, Observer, Strategy, and 20+ patterns — write reusable, maintainable, and elegant code.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Creational", "Structural", "Behavioral", "SOLID"],
        gradient: "from-emerald-400 to-cyan-600",
        icon: "DP",
        free: false,
      },
      {
        id: 30,
        title: "System Design Basics",
        description: "Design scalable systems — load balancing, caching, databases, message queues, and real-world architecture reviews.",
        level: "Advanced",
        duration: "10 weeks",
        skills: ["Scalability", "Caching", "Load Balancing", "Databases"],
        gradient: "from-cyan-500 to-blue-600",
        icon: "SD",
        free: false,
      },
    ],
  },

  /* ── 6. Emerging Technologies ── */
  {
    key: "emerging",
    title: "Emerging Technologies",
    subtitle: "Future-proof your career with AI, ML, and next-gen development skills",
    icon: Sparkles,
    iconColor: "text-fuchsia-400",
    gradient: "from-fuchsia-600 to-purple-700",
    courses: [
      {
        id: 31,
        title: "Programming for AI & ML",
        description: "NumPy, Pandas, scikit-learn, TensorFlow — build and train ML models from regression to deep neural networks.",
        level: "Intermediate",
        duration: "14 weeks",
        skills: ["NumPy", "Pandas", "TensorFlow", "scikit-learn"],
        gradient: "from-fuchsia-500 to-pink-600",
        icon: "AI",
        free: false,
      },
      {
        id: 32,
        title: "Python for Data Science",
        description: "Data wrangling, visualization, statistical analysis — transform raw data into actionable insights with Python.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Pandas", "Matplotlib", "Statistics", "Jupyter"],
        gradient: "from-pink-500 to-rose-600",
        icon: "DS2",
        free: false,
      },
      {
        id: 33,
        title: "Generative AI Development",
        description: "Build with LLMs — prompt engineering, fine-tuning, RAG pipelines, and creating AI-powered applications.",
        level: "Advanced",
        duration: "10 weeks",
        skills: ["LLMs", "Fine-Tuning", "RAG", "LangChain"],
        gradient: "from-purple-500 to-indigo-600",
        icon: "GA",
        free: false,
      },
      {
        id: 34,
        title: "Prompt Engineering",
        description: "Craft effective prompts for ChatGPT, Claude, and Gemini — chain-of-thought, few-shot, and advanced prompting techniques.",
        level: "Beginner",
        duration: "4 weeks",
        skills: ["CoT", "Few-Shot", "Chain Prompts", "Evaluation"],
        gradient: "from-indigo-500 to-violet-600",
        icon: "PE",
        free: true,
      },
      {
        id: 35,
        title: "AI Agent Development",
        description: "Build autonomous AI agents — tool use, planning, memory, multi-agent orchestration, and real-world deployment.",
        level: "Advanced",
        duration: "10 weeks",
        skills: ["Tool Use", "Planning", "Memory", "Orchestration"],
        gradient: "from-violet-500 to-purple-700",
        icon: "Ag",
        free: false,
      },
    ],
  },
];

/* ────────────────────────────────────────────
   Level badge styles
   ──────────────────────────────────────────── */
const levelStyle: Record<Level, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  Intermediate: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  Advanced: "bg-rose-500/15 text-rose-400 border border-rose-500/30",
};

const levelDot: Record<Level, string> = {
  Beginner: "bg-emerald-400",
  Intermediate: "bg-amber-400",
  Advanced: "bg-rose-400",
};

/* ────────────────────────────────────────────
   Category section component
   ──────────────────────────────────────────── */
function CategorySection({ category, index }: { category: Category; index: number }) {
  const [expanded, setExpanded] = useState(index < 2);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="mb-16"
    >
      {/* Category header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}>
            <category.icon className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <h2 className="font-display font-bold text-2xl text-white group-hover:text-brand-primary transition-colors">
              {category.title}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">{category.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-gray-500 bg-white/5 px-3 py-1 rounded-full">
            {category.courses.length} courses
          </span>
          <div className="w-9 h-9 rounded-xl glass border border-brand-border flex items-center justify-center group-hover:border-brand-primary/40 transition-colors">
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </div>
        </div>
      </button>

      {/* Courses grid */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
              {category.courses.map((course, ci) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: ci * 0.06 }}
                  className="group glass rounded-2xl border border-brand-border hover:border-brand-primary/40 overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col"
                >
                  {/* Thumbnail area */}
                  <div className={`relative h-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}>
                    {/* Abstract pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-2 right-4 w-20 h-20 border-2 border-white/40 rounded-full" />
                      <div className="absolute bottom-2 left-3 w-14 h-14 border-2 border-white/30 rounded-lg rotate-12" />
                      <div className="absolute top-8 left-8 w-6 h-6 bg-white/20 rounded-full" />
                    </div>

                    {/* Language icon */}
                    <div className="relative w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                      <span className="font-display font-bold text-2xl text-white">
                        {course.icon}
                      </span>
                    </div>

                    {/* Free / Pro badge */}
                    <div className="absolute top-3 right-3">
                      {course.free ? (
                        <span className="text-xs font-semibold bg-emerald-500/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">
                          Free
                        </span>
                      ) : (
                        <span className="text-xs font-semibold bg-brand-primary/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">
                          Pro
                        </span>
                      )}
                    </div>

                    {/* Level badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${levelStyle[course.level]}`}>
                        <span className={`inline-block w-1.5 h-1.5 rounded-full ${levelDot[course.level]} mr-1`} />
                        {course.level}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-semibold text-white text-[15px] mb-2 group-hover:text-brand-primary transition-colors leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3 flex-1">
                      {course.description}
                    </p>

                    {/* Duration */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {course.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] font-medium text-gray-400 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Enroll button */}
                    <Link
                      href={`/courses/${course.id}`}
                      className="block text-center py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all mt-auto"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

/* ────────────────────────────────────────────
   Main page component
   ──────────────────────────────────────────── */
export default function ProgrammingCoursesPage() {
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState<Level | "All">("All");
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const totalCourses = categories.reduce((sum, c) => sum + c.courses.length, 0);

  /* Filter courses across categories */
  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      courses: cat.courses.filter((c) => {
        const matchSearch =
          !search ||
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.description.toLowerCase().includes(search.toLowerCase()) ||
          c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
        const matchLevel = activeLevel === "All" || c.level === activeLevel;
        const matchFree = !showFreeOnly || c.free;
        return matchSearch && matchLevel && matchFree;
      }),
    }))
    .filter((cat) => cat.courses.length > 0);

  const filteredCount = filteredCategories.reduce((s, c) => s + c.courses.length, 0);

  const levels: (Level | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];

  return (
    <div className="min-h-screen bg-white pt-20 pb-16 grid-bg">
      <div className="max-w-7xl mx-auto px-4">
        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 relative"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-glow-purple opacity-30 pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              <Terminal className="w-3.5 h-3.5" />
              Programming Courses
            </div>

            <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
              Master <span className="gradient-text">Programming</span>
            </h1>

            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed mb-3">
              From first line of code to landing your dream job — 35 industry-relevant courses
              covering academics, coding interviews, competitive programming, and emerging tech.
            </p>

            <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mt-6">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-brand-primary" />
                <span><span className="text-white font-semibold">{totalCourses}</span> Courses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-brand-secondary" />
                <span><span className="text-white font-semibold">6</span> Categories</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span><span className="text-white font-semibold">{categories.reduce((s, c) => s + c.courses.filter((co) => co.free).length, 0)}</span> Free</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Filters ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-2xl border border-brand-border p-5 mb-10 sticky top-16 z-30"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search courses, skills, or topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>

            {/* Level pills */}
            <div className="flex gap-2 flex-wrap items-center">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setActiveLevel(l)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeLevel === l
                      ? "bg-brand-primary text-white shadow-glow-purple"
                      : "glass border border-brand-border text-gray-400 hover:text-white hover:border-brand-primary/30"
                  }`}
                >
                  {l}
                </button>
              ))}

              <div className="w-px h-6 bg-brand-border mx-1 hidden md:block" />

              <button
                onClick={() => setShowFreeOnly(!showFreeOnly)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  showFreeOnly
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    : "glass border border-brand-border text-gray-400 hover:text-white"
                }`}
              >
                Free Only
              </button>
            </div>
          </div>

          {/* Results info */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-border/50">
            <p className="text-xs text-gray-500">
              Showing <span className="text-white font-medium">{filteredCount}</span> of {totalCourses} courses
            </p>
            <Link
              href="/courses"
              className="flex items-center gap-1.5 text-xs text-brand-primary hover:text-brand-secondary transition-colors"
            >
              All Courses <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* ── Category sections ── */}
        {filteredCategories.map((cat, i) => (
          <CategorySection key={cat.key} category={cat} index={i} />
        ))}

        {/* Empty state */}
        {filteredCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No courses found</h3>
            <p className="text-gray-500 text-sm mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => { setSearch(""); setActiveLevel("All"); setShowFreeOnly(false); }}
              className="px-6 py-2.5 bg-brand-primary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
            >
              Clear Filters
            </button>
          </motion.div>
        )}

        {/* ── CTA Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-90" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-40 h-40 border-2 border-white rounded-full" />
            <div className="absolute bottom-4 left-8 w-24 h-24 border-2 border-white rounded-lg rotate-12" />
          </div>
          <div className="relative px-8 py-12 md:py-16 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to Start Your Coding Journey?
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Join thousands of engineering students mastering programming with Algonexz.
              Start with free courses and upgrade when you&apos;re ready.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/register"
                className="px-8 py-3.5 bg-white text-brand-primary text-sm font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg"
              >
                Get Started Free
              </Link>
              <Link
                href="/courses"
                className="px-8 py-3.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
              >
                Browse All Courses
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Clock, Users, Star, Search, Filter, Lock, ArrowRight } from "lucide-react";

const allCourses = [
  { id: 1, title: "Data Structures & Algorithms Bootcamp", description: "Master arrays, trees, graphs, DP and crack FAANG interviews.", instructor: "Arjun Mehta", level: "Intermediate", duration: "40h", students: 12400, rating: 4.9, tags: ["DSA", "Interviews", "FAANG"], color: "from-purple-600 to-indigo-700", free: true },
  { id: 2, title: "System Design for Engineers", description: "Design scalable systems like Netflix, Uber, and WhatsApp.", instructor: "Priya Sharma", level: "Advanced", duration: "30h", students: 8700, rating: 4.8, tags: ["System Design"], color: "from-cyan-600 to-blue-700", free: false },
  { id: 3, title: "Full-Stack Web Dev with Next.js", description: "Build production apps with Next.js 15, TypeScript, Prisma.", instructor: "Rahul Dev", level: "Beginner", duration: "50h", students: 15200, rating: 4.9, tags: ["Next.js", "React"], color: "from-orange-600 to-red-700", free: true },
  { id: 4, title: "Machine Learning Foundations", description: "From linear regression to neural networks with Python.", instructor: "Dr. Neha Gupta", level: "Intermediate", duration: "60h", students: 9800, rating: 4.7, tags: ["ML", "Python"], color: "from-green-600 to-emerald-700", free: false },
  { id: 5, title: "DevOps & Cloud Engineering", description: "Docker, Kubernetes, AWS, CI/CD pipelines from scratch.", instructor: "Kiran Reddy", level: "Advanced", duration: "45h", students: 6200, rating: 4.8, tags: ["DevOps", "AWS", "Docker"], color: "from-blue-600 to-sky-700", free: false },
  { id: 6, title: "Competitive Programming Masterclass", description: "Advanced algorithms for CP contests and ICPC preparation.", instructor: "Ankit Agarwal", level: "Advanced", duration: "35h", students: 4500, rating: 4.9, tags: ["CP", "Algorithms"], color: "from-pink-600 to-rose-700", free: true },
  { id: 7, title: "React Native for Mobile Dev", description: "Build cross-platform iOS and Android apps with React Native.", instructor: "Pooja Iyer", level: "Intermediate", duration: "40h", students: 7800, rating: 4.7, tags: ["React Native", "Mobile"], color: "from-violet-600 to-purple-700", free: false },
  { id: 8, title: "SQL & Database Design", description: "Master PostgreSQL, query optimization, and database modeling.", instructor: "Siddharth K.", level: "Beginner", duration: "20h", students: 11000, rating: 4.8, tags: ["SQL", "PostgreSQL"], color: "from-teal-600 to-cyan-700", free: true },
];

const levels = ["All", "Beginner", "Intermediate", "Advanced"];
const categories = ["All", "DSA", "Web Dev", "ML/AI", "DevOps", "Mobile", "CP", "Database"];

const diffStyle = {
  Beginner: "bg-green-500/20 text-green-400",
  Intermediate: "bg-yellow-500/20 text-yellow-400",
  Advanced: "bg-red-500/20 text-red-400",
};

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [showFree, setShowFree] = useState(false);

  const filtered = allCourses.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchLevel = level === "All" || c.level === level;
    const matchFree = !showFree || c.free;
    return matchSearch && matchLevel && matchFree;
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
          <span className="text-sm font-medium text-brand-secondary uppercase tracking-widest">Courses</span>
          <h1 className="font-display font-bold text-5xl text-white mt-3 mb-4">
            Learn from the <span className="gradient-text">Best</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Expert-crafted courses with interactive 3D visualizations, live code environments,
            and real project work. Start free, go pro when you&apos;re ready.
          </p>
        </motion.div>

        

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl border border-brand-border p-5 mb-10"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search courses or topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-brand-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap items-center">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    level === l
                      ? "bg-brand-primary text-white"
                      : "glass border border-brand-border text-gray-400 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
              <button
                onClick={() => setShowFree(!showFree)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  showFree
                    ? "bg-green-500/30 text-green-400 border border-green-500/50"
                    : "glass border border-brand-border text-gray-400 hover:text-white"
                }`}
              >
                Free Only
              </button>
            </div>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="text-white font-medium">{filtered.length}</span> courses
          </p>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-brand-primary hover:text-brand-secondary transition-colors"
          >
            My Enrollments <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="group glass rounded-2xl border border-brand-border hover:border-brand-primary/40 overflow-hidden transition-all duration-300 hover:shadow-card flex flex-col"
            >
              {/* Thumbnail */}
              <div className={`relative h-40 bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                <BookOpen className="w-16 h-16 text-white/20" />
                {!course.free && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Lock className="w-3 h-3 text-yellow-400" />
                    <span className="text-xs text-yellow-400">Pro</span>
                  </div>
                )}
                {course.free && (
                  <div className="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-xs text-white font-medium">Free</span>
                  </div>
                )}
                <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
                  {course.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs bg-black/40 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-yellow-400" />
                    <span className="text-xs font-medium">{course.rating}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${diffStyle[course.level as keyof typeof diffStyle]}`}>
                    {course.level}
                  </span>
                </div>

                <h3 className="font-semibold text-white text-sm mb-2 line-clamp-2 group-hover:text-brand-primary transition-colors flex-1">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-xs mb-3 line-clamp-2">{course.description}</p>

                <p className="text-xs text-gray-600 mb-3">by {course.instructor}</p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {(course.students / 1000).toFixed(1)}k students
                  </div>
                </div>

                <Link
                  href={`/courses/${course.id}`}
                  className="block text-center py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all mt-auto"
                >
                  {course.free ? "Start Free" : "Enroll Now"}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No courses match your filters. Try adjusting them.</p>
          </div>
        )}
      </div>
    </div>
  );
}

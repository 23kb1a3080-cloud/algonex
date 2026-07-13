"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Clock, Users, Star, ArrowRight, Lock } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Data Structures & Algorithms Bootcamp",
    description: "Master arrays, trees, graphs, DP and crack FAANG interviews with 200+ curated problems.",
    instructor: "Arjun Mehta",
    level: "Intermediate",
    duration: "40h",
    students: 12400,
    rating: 4.9,
    tags: ["DSA", "Interviews"],
    color: "from-purple-600 to-indigo-700",
    free: true,
  },
  {
    id: 2,
    title: "System Design for Engineers",
    description: "Design scalable systems like Netflix, Uber and WhatsApp with real-world case studies.",
    instructor: "Priya Sharma",
    level: "Advanced",
    duration: "30h",
    students: 8700,
    rating: 4.8,
    tags: ["System Design"],
    color: "from-cyan-600 to-blue-700",
    free: false,
  },
  {
    id: 3,
    title: "Full-Stack Web Dev with Next.js",
    description: "Build production-grade apps with Next.js 15, TypeScript, Prisma, and Tailwind CSS.",
    instructor: "Rahul Dev",
    level: "Beginner",
    duration: "50h",
    students: 15200,
    rating: 4.9,
    tags: ["Next.js", "React"],
    color: "from-orange-600 to-red-700",
    free: true,
  },
  {
    id: 4,
    title: "Machine Learning Foundations",
    description: "From linear regression to neural networks — hands-on ML with Python and TensorFlow.",
    instructor: "Dr. Neha Gupta",
    level: "Intermediate",
    duration: "60h",
    students: 9800,
    rating: 4.7,
    tags: ["ML", "Python"],
    color: "from-green-600 to-emerald-700",
    free: false,
  },
];

const levelStyle: Record<string, string> = {
  Beginner:     "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced:     "bg-red-100 text-red-700",
};

export default function CoursesPreview() {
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
            <span className="text-sm font-medium text-brand-secondary uppercase tracking-widest">Courses</span>
            <h2 className="font-display font-bold text-4xl text-gray-900 mt-2">
              Learn from the <span className="gradient-text">Best</span>
            </h2>
            <p className="text-gray-500 mt-2 max-w-xl">
              Expert-crafted courses with interactive code environments and real project work.
            </p>
          </div>
          <Link
            href="/courses"
            className="hidden md:flex items-center gap-2 text-sm text-brand-primary hover:text-brand-secondary transition-colors whitespace-nowrap"
          >
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-brand-primary/40 overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col"
            >
              {/* Thumbnail */}
              <div className={`relative h-36 bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                <BookOpen className="w-14 h-14 text-white/20" />
                {course.free ? (
                  <span className="absolute top-3 right-3 text-xs font-medium bg-green-500/90 text-white px-2 py-0.5 rounded-full">
                    Free
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-yellow-400 text-xs px-2 py-0.5 rounded-full">
                    <Lock className="w-2.5 h-2.5" /> Pro
                  </span>
                )}
                <div className="absolute bottom-3 left-3 flex gap-1">
                  {course.tags.map((t) => (
                    <span key={t} className="text-xs bg-black/40 text-white px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-yellow-400" />
                    <span className="text-xs font-medium">{course.rating}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${levelStyle[course.level]}`}>
                    {course.level}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-brand-primary transition-colors flex-1">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-xs mb-3 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
                <p className="text-xs text-gray-400 mb-4">by {course.instructor}</p>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{(course.students / 1000).toFixed(1)}k</span>
                </div>

                <Link
                  href={`/courses/${course.id}`}
                  className="block text-center py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-all mt-auto"
                >
                  {course.free ? "Start Free" : "Enroll Now"}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/courses" className="inline-flex items-center gap-2 text-brand-primary text-sm">
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

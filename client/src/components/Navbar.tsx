"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, Code2, ChevronDown,
  BookOpen, Globe, Brain, BarChart2, Shield, Cloud,
  Terminal, Layers, Database, HelpCircle, FolderGit2,
  Zap, Clock, Users, Trophy,
  LayoutDashboard, Award, Star, Settings,
} from "lucide-react";

const navLinks = [
  {
    label: "Courses",
    icon: BookOpen,
    color: "text-purple-400",
    sub: [
      { label: "Programming",      href: "/courses/programming",   icon: Terminal },
      { label: "Web Development",  href: "/courses/web",           icon: Globe },
      { label: "AI & ML",          href: "/courses/ai-ml",         icon: Brain },
      { label: "Data Science",     href: "/courses/data-science",  icon: BarChart2 },
      { label: "Cyber Security",   href: "/courses/cyber-security",icon: Shield },
      { label: "Cloud & DevOps",   href: "/courses/cloud-devops",  icon: Cloud },
    ],
  },
  {
    label: "💻 Challenges",
    icon: Code2,
    color: "text-cyan-400",
    sub: [
      { label: "Coding",   href: "/challenges",          icon: Terminal },
      { label: "DSA",      href: "/challenges/dsa",      icon: Layers },
      { label: "SQL",      href: "/challenges/sql",      icon: Database },
      { label: "Quizzes",  href: "/challenges/quizzes",  icon: HelpCircle },
      { label: "Projects", href: "/challenges/projects", icon: FolderGit2 },
    ],
  },
  {
    label: "🏆 Hackathons",
    icon: Trophy,
    color: "text-orange-400",
    sub: [
      { label: "Live",        href: "/hackathons?status=live",     icon: Zap },
      { label: "Upcoming",    href: "/hackathons?status=upcoming", icon: Clock },
      { label: "Team Finder", href: "/hackathons/teams",           icon: Users },
      { label: "Winners",     href: "/hackathons/winners",         icon: Trophy },
    ],
  },
  {
    label: "👤 Profile",
    icon: LayoutDashboard,
    color: "text-green-400",
    sub: [
      { label: "Dashboard",     href: "/dashboard",    icon: LayoutDashboard },
      { label: "Certificates",  href: "/certificates", icon: Award },
      { label: "Achievements",  href: "/achievements", icon: Star },
      { label: "Settings",      href: "/settings",     icon: Settings },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled]           = useState(false);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-glow-purple">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-xl gradient-text">Algonexz</span>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={`w-3 h-3 opacity-60 transition-transform duration-200 ${
                      activeDropdown === link.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl border border-gray-200 p-2 shadow-lg"
                    >
                      {link.sub.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all group"
                        >
                          <item.icon className={`w-4 h-4 ${link.color} group-hover:scale-110 transition-transform`} />
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* ── Auth buttons ── */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-xl hover:opacity-90 transition-all shadow-glow-purple"
            >
              Get Started Free
            </Link>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            className="md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link) => (
                <div key={link.label}>
                  {/* Section header */}
                  <button
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                    }
                    className="flex items-center justify-between w-full px-3 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        mobileExpanded === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Sub-items */}
                  <AnimatePresence>
                    {mobileExpanded === link.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden ml-3 border-l border-gray-200 pl-3 mb-1"
                      >
                        {link.sub.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                          >
                            <item.icon className={`w-4 h-4 ${link.color}`} />
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Auth */}
              <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 text-center text-gray-600 hover:text-gray-900 border border-gray-200 rounded-xl transition-all text-sm"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 text-center font-semibold bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-xl text-sm hover:opacity-90 transition-all"
                >
                  Get Started Free
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

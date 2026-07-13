"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Clock, Star, Search, ArrowRight,
  Monitor, Layout, Server, Database, Layers,
  Rocket, Wrench, Cloud, FolderGit2,
  ChevronDown, ChevronUp, Sun, Moon,
  TrendingUp, Award, Users, Zap,
  Globe, Code2, Palette, Box, Shield,
  Sparkles, FileCode, BarChart3, Lock
} from "lucide-react";

/* ────────────────────────────────────────────
   Types
   ──────────────────────────────────────────── */

type Level = "Beginner" | "Intermediate" | "Advanced";
type TagType = "trending" | "recommended" | "new" | null;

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
  instructor: string;
  rating: number;
  students: number;
  tag: TagType;
}

interface Category {
  key: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  gradient: string;
  courses: Course[];
}

/* ────────────────────────────────────────────
   Course data – 9 categories, 54 courses
   ──────────────────────────────────────────── */

const categories: Category[] = [
  /* ── 1. Frontend Development ── */
  {
    key: "frontend",
    title: "Frontend Development",
    subtitle: "Master the building blocks of every website — from HTML structure to responsive layouts and modern CSS",
    icon: Palette,
    gradient: "from-rose-600 to-pink-700",
    courses: [
      {
        id: 101,
        title: "HTML5 Fundamentals",
        description: "Build semantic, accessible web pages with HTML5 — forms, multimedia, APIs, and SEO-friendly structure.",
        level: "Beginner",
        duration: "4 weeks",
        skills: ["Semantic HTML", "Forms", "Media", "SEO Structure"],
        gradient: "from-orange-500 to-red-600",
        icon: "H5",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.8,
        students: 18500,
        tag: "trending",
      },
      {
        id: 102,
        title: "CSS3 & Responsive Design",
        description: "Flexbox, Grid, animations, media queries — craft pixel-perfect layouts that work on every device.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["Flexbox", "Grid", "Animations", "Media Queries"],
        gradient: "from-blue-500 to-indigo-600",
        icon: "CS",
        free: true,
        instructor: "Priya Sharma",
        rating: 4.9,
        students: 15200,
        tag: "recommended",
      },
      {
        id: 103,
        title: "JavaScript Essentials",
        description: "Variables, functions, DOM, events — the essential JS that powers every interactive website on the internet.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["DOM", "Events", "Functions", "Async Basics"],
        gradient: "from-yellow-500 to-amber-600",
        icon: "JS",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.9,
        students: 22100,
        tag: "trending",
      },
      {
        id: 104,
        title: "Advanced JavaScript (ES6+)",
        description: "Promises, async/await, closures, modules, destructuring — write modern JS that senior developers respect.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Async/Await", "Closures", "Modules", "Destructuring"],
        gradient: "from-amber-500 to-yellow-600",
        icon: "ES",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.7,
        students: 9400,
        tag: null,
      },
      {
        id: 105,
        title: "TypeScript",
        description: "Add type safety to JavaScript — generics, interfaces, decorators, and TypeScript-powered React development.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["Types", "Interfaces", "Generics", "TS+React"],
        gradient: "from-blue-600 to-sky-700",
        icon: "TS",
        free: false,
        instructor: "Siddharth K.",
        rating: 4.8,
        students: 11200,
        tag: "trending",
      },
      {
        id: 106,
        title: "Bootstrap",
        description: "Rapid UI prototyping with Bootstrap 5 — components, grid system, utilities, and responsive themes.",
        level: "Beginner",
        duration: "3 weeks",
        skills: ["Components", "Grid", "Utilities", "Themes"],
        gradient: "from-purple-500 to-violet-600",
        icon: "BS",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.6,
        students: 13800,
        tag: null,
      },
      {
        id: 107,
        title: "Tailwind CSS",
        description: "Utility-first CSS for rapid UI development — custom configs, responsive design, and component patterns.",
        level: "Intermediate",
        duration: "5 weeks",
        skills: ["Utilities", "Custom Config", "Components", "Responsive"],
        gradient: "from-cyan-500 to-teal-600",
        icon: "TW",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.9,
        students: 16800,
        tag: "trending",
      },
      {
        id: 108,
        title: "Sass/SCSS",
        description: "Variables, mixins, nesting, partials — write maintainable CSS with Sass preprocessors for large projects.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["Variables", "Mixins", "Nesting", "Partials"],
        gradient: "from-rose-500 to-pink-600",
        icon: "SS",
        free: false,
        instructor: "Priya Sharma",
        rating: 4.5,
        students: 7200,
        tag: null,
      },
    ],
  },

  /* ── 2. Frontend Frameworks ── */
  {
    key: "frontend-frameworks",
    title: "Frontend Frameworks",
    subtitle: "Build powerful single-page applications and production-grade UIs with the frameworks companies actually hire for",
    icon: Layout,
    gradient: "from-violet-600 to-purple-700",
    courses: [
      {
        id: 109,
        title: "React.js",
        description: "Components, hooks, state, props, JSX — the most in-demand frontend framework for modern web development.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Hooks", "Components", "State", "Props"],
        gradient: "from-sky-500 to-cyan-600",
        icon: "Re",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.9,
        students: 28500,
        tag: "trending",
      },
      {
        id: 110,
        title: "Next.js",
        description: "SSR, SSG, API routes, middleware, Image optimization — build production apps with the React meta-framework.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["SSR", "SSG", "API Routes", "Middleware"],
        gradient: "from-gray-600 to-slate-700",
        icon: "Nx",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.8,
        students: 14200,
        tag: "recommended",
      },
      {
        id: 111,
        title: "Angular",
        description: "Modules, services, RxJS, dependency injection — enterprise-grade SPA development with Angular 17+.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["Modules", "RxJS", "DI", "Routing"],
        gradient: "from-red-500 to-rose-600",
        icon: "An",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.6,
        students: 9800,
        tag: null,
      },
      {
        id: 112,
        title: "Vue.js",
        description: "Composition API, reactive data, Vuex, Vue Router — elegant and approachable framework for modern UIs.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Composition API", "Reactivity", "Vuex", "Router"],
        gradient: "from-emerald-500 to-green-600",
        icon: "Vu",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.7,
        students: 8500,
        tag: null,
      },
      {
        id: 113,
        title: "Redux State Management",
        description: "Predictable state containers — Redux Toolkit, async actions, middleware, and state architecture patterns.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["Redux Toolkit", "Actions", "Middleware", "Selectors"],
        gradient: "from-indigo-500 to-purple-600",
        icon: "Rd",
        free: false,
        instructor: "Siddharth K.",
        rating: 4.5,
        students: 6400,
        tag: null,
      },
    ],
  },

  /* ── 3. Backend Development ── */
  {
    key: "backend",
    title: "Backend Development",
    subtitle: "Build the server side that powers every web application — APIs, frameworks, authentication, and data handling",
    icon: Server,
    gradient: "from-emerald-600 to-green-700",
    courses: [
      {
        id: 114,
        title: "Node.js",
        description: "Event loop, streams, modules, clustering — the runtime that lets JavaScript run on the server side.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Event Loop", "Streams", "Modules", "Cluster"],
        gradient: "from-green-500 to-emerald-600",
        icon: "No",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.8,
        students: 19200,
        tag: "trending",
      },
      {
        id: 115,
        title: "Express.js",
        description: "Routing, middleware, error handling, REST patterns — build web servers and APIs with Express 4+.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["Routing", "Middleware", "Error Handling", "REST"],
        gradient: "from-teal-500 to-cyan-600",
        icon: "Ex",
        free: true,
        instructor: "Kiran Reddy",
        rating: 4.7,
        students: 15800,
        tag: "recommended",
      },
      {
        id: 116,
        title: "PHP Development",
        description: "PHP 8+, Laravel basics, MySQL integration, session management — still powering 77% of the web.",
        level: "Beginner",
        duration: "8 weeks",
        skills: ["PHP 8", "Laravel", "MySQL", "Sessions"],
        gradient: "from-indigo-500 to-violet-600",
        icon: "PH",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.5,
        students: 8200,
        tag: null,
      },
      {
        id: 117,
        title: "Python Django",
        description: "Models, views, templates, admin panel — build secure, scalable web apps fast with Django's batteries-included approach.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Models", "Views", "Admin", "ORM"],
        gradient: "from-lime-500 to-green-600",
        icon: "Dj",
        free: false,
        instructor: "Dr. Neha Gupta",
        rating: 4.7,
        students: 11400,
        tag: null,
      },
      {
        id: 118,
        title: "Python Flask",
        description: "Lightweight micro-framework — routing, templates, REST APIs, and rapid prototyping for small-to-medium projects.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["Routing", "Templates", "REST", "Blueprints"],
        gradient: "from-green-400 to-emerald-500",
        icon: "Fl",
        free: true,
        instructor: "Siddharth K.",
        rating: 4.6,
        students: 7600,
        tag: null,
      },
      {
        id: 119,
        title: "Java Spring Boot",
        description: "Enterprise backend with Spring — dependency injection, JPA, security, and microservices-ready architecture.",
        level: "Advanced",
        duration: "12 weeks",
        skills: ["DI", "JPA", "Security", "Microservices"],
        gradient: "from-red-500 to-orange-600",
        icon: "SB",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.8,
        students: 10600,
        tag: "recommended",
      },
      {
        id: 120,
        title: "REST API Development",
        description: "Design clean REST APIs — HTTP methods, status codes, versioning, documentation with Swagger/OpenAPI.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["HTTP Methods", "Versioning", "Swagger", "Auth"],
        gradient: "from-cyan-500 to-blue-600",
        icon: "RA",
        free: true,
        instructor: "Kiran Reddy",
        rating: 4.7,
        students: 12800,
        tag: null,
      },
      {
        id: 121,
        title: "GraphQL",
        description: "Queries, mutations, subscriptions, schema design — flexible API layer that solves REST's over/under-fetching.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["Queries", "Mutations", "Schema", "Apollo"],
        gradient: "from-pink-500 to-rose-600",
        icon: "GQ",
        free: false,
        instructor: "Siddharth K.",
        rating: 4.6,
        students: 5400,
        tag: "new",
      },
    ],
  },

  /* ── 4. Database Technologies ── */
  {
    key: "database",
    title: "Database Technologies",
    subtitle: "Store, query, and manage data — from relational SQL to NoSQL and real-time cloud databases",
    icon: Database,
    gradient: "from-blue-600 to-indigo-700",
    courses: [
      {
        id: 122,
        title: "MySQL",
        description: "The world's most popular open-source database — queries, joins, indexing, stored procedures, and optimization.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["Queries", "Joins", "Indexing", "Procedures"],
        gradient: "from-blue-500 to-sky-600",
        icon: "My",
        free: true,
        instructor: "Priya Sharma",
        rating: 4.7,
        students: 14200,
        tag: null,
      },
      {
        id: 123,
        title: "PostgreSQL",
        description: "Advanced relational database — JSONB, CTEs, window functions, and full-text search for complex applications.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["JSONB", "CTEs", "Window Funcs", "Full-Text"],
        gradient: "from-indigo-500 to-blue-600",
        icon: "Pg",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.8,
        students: 9800,
        tag: "trending",
      },
      {
        id: 124,
        title: "MongoDB",
        description: "Document-oriented NoSQL — schema design, aggregation pipeline, indexing, and Mongoose ODM for Node.js.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["Schema Design", "Aggregation", "Mongoose", "Indexing"],
        gradient: "from-emerald-500 to-green-600",
        icon: "Mo",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.7,
        students: 12500,
        tag: "recommended",
      },
      {
        id: 125,
        title: "Firebase",
        description: "Real-time database, authentication, hosting, Firestore — Google's backend-as-a-service for rapid prototyping.",
        level: "Beginner",
        duration: "4 weeks",
        skills: ["Firestore", "Auth", "Hosting", "Realtime DB"],
        gradient: "from-amber-500 to-orange-600",
        icon: "Fb",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.6,
        students: 8800,
        tag: null,
      },
      {
        id: 126,
        title: "SQL Fundamentals",
        description: "SELECT, INSERT, UPDATE, DELETE, JOINs, subqueries — the universal database language every developer must know.",
        level: "Beginner",
        duration: "6 weeks",
        skills: ["SELECT", "JOINs", "Subqueries", "Constraints"],
        gradient: "from-teal-500 to-cyan-600",
        icon: "SQ",
        free: true,
        instructor: "Priya Sharma",
        rating: 4.9,
        students: 19500,
        tag: "trending",
      },
    ],
  },

  /* ── 5. Full Stack Development ── */
  {
    key: "fullstack",
    title: "Full Stack Development",
    subtitle: "Combine frontend and backend skills to build complete web applications end-to-end — the most hireable skill set",
    icon: Layers,
    gradient: "from-cyan-600 to-sky-700",
    courses: [
      {
        id: 127,
        title: "MERN Stack (MongoDB, Express, React, Node)",
        description: "Build full-stack JS apps — React frontend, Express API, MongoDB database, and Node runtime. The complete stack.",
        level: "Intermediate",
        duration: "16 weeks",
        skills: ["React", "Express", "MongoDB", "Node.js"],
        gradient: "from-cyan-500 to-blue-600",
        icon: "MN",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.9,
        students: 24200,
        tag: "trending",
      },
      {
        id: 128,
        title: "MEAN Stack (MongoDB, Express, Angular, Node)",
        description: "Enterprise full-stack with Angular — SPA frontend, Express backend, and MongoDB for data persistence.",
        level: "Intermediate",
        duration: "16 weeks",
        skills: ["Angular", "Express", "MongoDB", "Node.js"],
        gradient: "from-red-500 to-orange-600",
        icon: "MA",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.6,
        students: 8200,
        tag: null,
      },
      {
        id: 129,
        title: "Full Stack Web Development",
        description: "Comprehensive bootcamp — HTML to deployment, frontend to backend, databases to DevOps in one integrated path.",
        level: "Beginner",
        duration: "24 weeks",
        skills: ["HTML/CSS", "JS", "Backend", "Deployment"],
        gradient: "from-violet-500 to-purple-600",
        icon: "FS",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.8,
        students: 17800,
        tag: "recommended",
      },
      {
        id: 130,
        title: "Authentication & Authorization",
        description: "JWT, OAuth 2.0, session management, role-based access, password hashing — secure every web application.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["JWT", "OAuth 2.0", "RBAC", "Sessions"],
        gradient: "from-rose-500 to-red-600",
        icon: "Au",
        free: false,
        instructor: "Siddharth K.",
        rating: 4.7,
        students: 7600,
        tag: null,
      },
      {
        id: 131,
        title: "API Integration",
        description: "Fetch, Axios, REST consumption, third-party APIs, rate limiting, error handling — connect your app to the world.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["Fetch", "Axios", "3rd-Party APIs", "Error Handling"],
        gradient: "from-orange-500 to-amber-600",
        icon: "AI",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.6,
        students: 9400,
        tag: null,
      },
    ],
  },

  /* ── 6. Modern Web Technologies ── */
  {
    key: "modern-web",
    title: "Modern Web Technologies",
    subtitle: "Stay ahead with progressive web apps, SSR, Jamstack, performance optimization, and accessibility standards",
    icon: Sparkles,
    gradient: "from-fuchsia-600 to-purple-700",
    courses: [
      {
        id: 132,
        title: "Progressive Web Apps (PWA)",
        description: "Service workers, offline support, push notifications, installability — turn any website into a native-like app.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["Service Workers", "Offline", "Push", "Manifest"],
        gradient: "from-purple-500 to-indigo-600",
        icon: "PW",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.6,
        students: 5800,
        tag: null,
      },
      {
        id: 133,
        title: "Server-Side Rendering (SSR)",
        description: "Next.js SSR, hydration, streaming, ISR — faster load times, better SEO, and improved user experience.",
        level: "Advanced",
        duration: "6 weeks",
        skills: ["Hydration", "Streaming", "ISR", "SEO"],
        gradient: "from-gray-500 to-slate-600",
        icon: "SR",
        free: false,
        instructor: "Rahul Dev",
        rating: 4.7,
        students: 7200,
        tag: "recommended",
      },
      {
        id: 134,
        title: "Jamstack Development",
        description: "Static site generators, headless CMS, API-first architecture — build fast, secure, and scalable sites.",
        level: "Intermediate",
        duration: "6 weeks",
        skills: ["SSG", "Headless CMS", "API-First", "Netlify"],
        gradient: "from-teal-500 to-emerald-600",
        icon: "JM",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.5,
        students: 4600,
        tag: null,
      },
      {
        id: 135,
        title: "Web Performance Optimization",
        description: "Core Web Vitals, lazy loading, code splitting, caching strategies — make every millisecond count.",
        level: "Advanced",
        duration: "5 weeks",
        skills: ["Core Vitals", "Lazy Load", "Code Split", "Caching"],
        gradient: "from-amber-500 to-yellow-600",
        icon: "WP",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.8,
        students: 6400,
        tag: "trending",
      },
      {
        id: 136,
        title: "SEO for Developers",
        description: "Meta tags, structured data, robots.txt, sitemaps, canonical URLs — technical SEO that developers can implement.",
        level: "Beginner",
        duration: "3 weeks",
        skills: ["Meta Tags", "Schema", "Sitemaps", "Canonical"],
        gradient: "from-green-500 to-lime-600",
        icon: "SE",
        free: true,
        instructor: "Priya Sharma",
        rating: 4.5,
        students: 5200,
        tag: null,
      },
      {
        id: 137,
        title: "Web Accessibility (WCAG)",
        description: "ARIA, screen readers, color contrast, keyboard navigation — build inclusive websites that everyone can use.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["ARIA", "Screen Readers", "Contrast", "Keyboard Nav"],
        gradient: "from-blue-500 to-cyan-600",
        icon: "WA",
        free: true,
        instructor: "Dr. Neha Gupta",
        rating: 4.6,
        students: 3800,
        tag: "new",
      },
    ],
  },

  /* ── 7. Development Tools ── */
  {
    key: "dev-tools",
    title: "Development Tools",
    subtitle: "Master the tools professional developers use daily — version control, editors, build tools, and debugging",
    icon: Wrench,
    gradient: "from-slate-600 to-gray-700",
    courses: [
      {
        id: 138,
        title: "Git & GitHub",
        description: "Commits, branches, merges, pull requests, CI hooks — the version control workflow every team uses.",
        level: "Beginner",
        duration: "4 weeks",
        skills: ["Commits", "Branches", "PRs", "CI Hooks"],
        gradient: "from-orange-500 to-red-600",
        icon: "Gi",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.9,
        students: 24500,
        tag: "trending",
      },
      {
        id: 139,
        title: "VS Code for Web Developers",
        description: "Extensions, debugging, snippets, terminal integration, Git UI — supercharge your workflow in the #1 editor.",
        level: "Beginner",
        duration: "2 weeks",
        skills: ["Extensions", "Debugging", "Snippets", "Terminal"],
        gradient: "from-blue-500 to-sky-600",
        icon: "VS",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.7,
        students: 16200,
        tag: null,
      },
      {
        id: 140,
        title: "NPM & Package Management",
        description: "Install, update, publish, scripts, workspaces — manage JavaScript dependencies without breaking your project.",
        level: "Beginner",
        duration: "2 weeks",
        skills: ["Install", "Scripts", "Publish", "Workspaces"],
        gradient: "from-red-500 to-rose-600",
        icon: "NM",
        free: true,
        instructor: "Siddharth K.",
        rating: 4.5,
        students: 8800,
        tag: null,
      },
      {
        id: 141,
        title: "Webpack & Vite",
        description: "Module bundling, HMR, tree shaking, code splitting — understand build tools and choose the right one for your project.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["Bundling", "HMR", "Tree Shaking", "Code Split"],
        gradient: "from-violet-500 to-purple-600",
        icon: "BV",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.6,
        students: 5400,
        tag: null,
      },
      {
        id: 142,
        title: "Chrome Developer Tools",
        description: "Console, network tab, performance profiler, Lighthouse — debug, profile, and optimize like a senior dev.",
        level: "Beginner",
        duration: "2 weeks",
        skills: ["Console", "Network", "Profiler", "Lighthouse"],
        gradient: "from-green-500 to-emerald-600",
        icon: "CD",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.6,
        students: 10600,
        tag: null,
      },
    ],
  },

  /* ── 8. Deployment & Hosting ── */
  {
    key: "deployment",
    title: "Deployment & Hosting",
    subtitle: "Take your projects live — deploy on cloud platforms, set up CI/CD, and ship production-grade applications",
    icon: Cloud,
    gradient: "from-sky-600 to-blue-700",
    courses: [
      {
        id: 143,
        title: "Deploying on Vercel",
        description: "Zero-config deployments, edge functions, analytics, preview URLs — the fastest way to ship Next.js and React apps.",
        level: "Beginner",
        duration: "2 weeks",
        skills: ["Deploy", "Edge Funcs", "Analytics", "Preview URLs"],
        gradient: "from-gray-600 to-slate-700",
        icon: "Ve",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.8,
        students: 12800,
        tag: "recommended",
      },
      {
        id: 144,
        title: "Deploying on Netlify",
        description: "Static hosting, forms, functions, identity — deploy Jamstack and frontend projects with CI/CD built in.",
        level: "Beginner",
        duration: "2 weeks",
        skills: ["Static Host", "Forms", "Functions", "CI/CD"],
        gradient: "from-teal-500 to-cyan-600",
        icon: "Ne",
        free: true,
        instructor: "Pooja Iyer",
        rating: 4.6,
        students: 7200,
        tag: null,
      },
      {
        id: 145,
        title: "Hosting on AWS",
        description: "S3, EC2, Lambda, CloudFront, RDS — deploy scalable web applications on Amazon's cloud infrastructure.",
        level: "Advanced",
        duration: "8 weeks",
        skills: ["S3", "EC2", "Lambda", "CloudFront"],
        gradient: "from-orange-500 to-amber-600",
        icon: "AW",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.7,
        students: 9400,
        tag: "trending",
      },
      {
        id: 146,
        title: "Hosting on Azure",
        description: "App Services, Azure Functions, Cosmos DB, CDN — deploy and scale on Microsoft's enterprise cloud platform.",
        level: "Advanced",
        duration: "8 weeks",
        skills: ["App Services", "Functions", "Cosmos DB", "CDN"],
        gradient: "from-blue-500 to-indigo-600",
        icon: "Az",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.5,
        students: 6800,
        tag: null,
      },
      {
        id: 147,
        title: "CI/CD for Web Applications",
        description: "GitHub Actions, Docker, automated testing, pipeline design — ship code with confidence and zero manual steps.",
        level: "Intermediate",
        duration: "4 weeks",
        skills: ["GitHub Actions", "Docker", "Testing", "Pipelines"],
        gradient: "from-lime-500 to-green-600",
        icon: "CI",
        free: false,
        instructor: "Siddharth K.",
        rating: 4.7,
        students: 7600,
        tag: "recommended",
      },
    ],
  },

  /* ── 9. Real-World Projects ── */
  {
    key: "projects",
    title: "Real-World Projects",
    subtitle: "Build portfolio-ready projects that prove your skills to recruiters and hiring managers",
    icon: FolderGit2,
    gradient: "from-amber-600 to-orange-700",
    courses: [
      {
        id: 148,
        title: "Portfolio Website",
        description: "Design and deploy a personal portfolio — React/Next.js, responsive, SEO-optimized, and hosted on Vercel.",
        level: "Beginner",
        duration: "4 weeks",
        skills: ["React", "Responsive", "SEO", "Deployment"],
        gradient: "from-violet-500 to-purple-600",
        icon: "PW",
        free: true,
        instructor: "Rahul Dev",
        rating: 4.9,
        students: 18500,
        tag: "trending",
      },
      {
        id: 149,
        title: "E-Commerce Website",
        description: "Full-stack storefront — product catalog, cart, checkout, payments, admin dashboard with the MERN stack.",
        level: "Intermediate",
        duration: "12 weeks",
        skills: ["Catalog", "Cart", "Payments", "Admin"],
        gradient: "from-emerald-500 to-teal-600",
        icon: "EC",
        free: false,
        instructor: "Ankit Agarwal",
        rating: 4.8,
        students: 12800,
        tag: "recommended",
      },
      {
        id: 150,
        title: "Blog Platform",
        description: "CMS, rich text editor, categories, comments, SEO — build a production blog platform with Next.js and Prisma.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["CMS", "Editor", "Comments", "SEO"],
        gradient: "from-cyan-500 to-sky-600",
        icon: "BP",
        free: false,
        instructor: "Priya Sharma",
        rating: 4.7,
        students: 9200,
        tag: null,
      },
      {
        id: 151,
        title: "Social Media App",
        description: "Posts, likes, comments, real-time feed, followers — build a Twitter-like platform with React and Node.js.",
        level: "Intermediate",
        duration: "10 weeks",
        skills: ["Real-time", "Feed", "Followers", "WebSocket"],
        gradient: "from-blue-500 to-indigo-600",
        icon: "SM",
        free: false,
        instructor: "Kiran Reddy",
        rating: 4.7,
        students: 8400,
        tag: null,
      },
      {
        id: 152,
        title: "Job Portal",
        description: "Job listings, applications, employer dashboard, search filters — build an Indeed-like platform for campus placements.",
        level: "Advanced",
        duration: "12 weeks",
        skills: ["Search", "Filters", "Dashboards", "Applications"],
        gradient: "from-rose-500 to-red-600",
        icon: "JP",
        free: false,
        instructor: "Arjun Mehta",
        rating: 4.6,
        students: 5800,
        tag: null,
      },
      {
        id: 153,
        title: "Learning Management System (LMS)",
        description: "Courses, modules, progress tracking, video hosting, quizzes — build a Moodle-like platform from scratch.",
        level: "Advanced",
        duration: "16 weeks",
        skills: ["Courses", "Progress", "Video", "Quizzes"],
        gradient: "from-purple-500 to-fuchsia-600",
        icon: "LM",
        free: false,
        instructor: "Dr. Neha Gupta",
        rating: 4.8,
        students: 6200,
        tag: "new",
      },
      {
        id: 154,
        title: "Chat Application",
        description: "Real-time messaging, rooms, typing indicators, file sharing — build a Slack-like app with Socket.io and React.",
        level: "Intermediate",
        duration: "8 weeks",
        skills: ["WebSocket", "Rooms", "File Share", "Typing"],
        gradient: "from-green-500 to-lime-600",
        icon: "Ch",
        free: true,
        instructor: "Ankit Agarwal",
        rating: 4.7,
        students: 10200,
        tag: "recommended",
      },
    ],
  },
];

/* ────────────────────────────────────────────
   Level & Tag badge styles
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
   Light mode class overrides
   ──────────────────────────────────────────── */

const lightMode = {
  page: "bg-white",
  heroText: "text-gray-900",
  heroSubtext: "text-gray-600",
  statLabel: "text-gray-500",
  statValue: "text-gray-900",
  filterBar: "bg-white/80 backdrop-blur-xl border-gray-200",
  filterInput: "bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-brand-primary",
  pillActive: "bg-brand-primary text-white shadow-glow-purple",
  pillInactive: "bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-brand-primary/30",
  freeBtnActive: "bg-emerald-100 text-emerald-700 border border-emerald-300",
  freeBtnInactive: "bg-white border border-gray-200 text-gray-500 hover:text-gray-700",
  resultText: "text-gray-500",
  resultValue: "text-gray-900",
  catTitle: "text-gray-900 group-hover:text-brand-primary",
  catSub: "text-gray-500",
  catCount: "text-gray-400 bg-gray-100",
  chevron: "bg-white border-gray-200 group-hover:border-brand-primary/40",
  card: "bg-white border-gray-200 hover:border-brand-primary/40",
  cardTitle: "text-gray-900 group-hover:text-brand-primary",
  cardDesc: "text-gray-500",
  cardDuration: "text-gray-500",
  cardSkill: "text-gray-500 bg-gray-100 border-gray-200",
  instructor: "text-gray-500",
  starText: "text-amber-500",
  ctaSection: "bg-white border-gray-200",
  ctaTitle: "text-gray-900",
  ctaDesc: "text-gray-600",
  emptyTitle: "text-gray-900",
  emptyDesc: "text-gray-500",
};

const darkMode = {
  page: "bg-white",
  heroText: "text-white",
  heroSubtext: "text-gray-400",
  statLabel: "text-gray-500",
  statValue: "text-white",
  filterBar: "glass border-brand-border",
  filterInput: "bg-white/5 border-brand-border text-white placeholder-gray-600 focus:border-brand-primary",
  pillActive: "bg-brand-primary text-white shadow-glow-purple",
  pillInactive: "glass border-brand-border text-gray-400 hover:text-white",
  freeBtnActive: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",
  freeBtnInactive: "glass border-brand-border text-gray-400 hover:text-white",
  resultText: "text-gray-500",
  resultValue: "text-white",
  catTitle: "text-white group-hover:text-brand-primary",
  catSub: "text-gray-500",
  catCount: "text-gray-500 bg-white/5",
  chevron: "glass border-brand-border group-hover:border-brand-primary/40",
  card: "glass border-brand-border hover:border-brand-primary/40",
  cardTitle: "text-white group-hover:text-brand-primary",
  cardDesc: "text-gray-500",
  cardDuration: "text-gray-400",
  cardSkill: "text-gray-400 bg-white/[0.04] border-white/[0.06]",
  instructor: "text-gray-500",
  starText: "text-yellow-400",
  ctaSection: "glass border-brand-border",
  ctaTitle: "text-white",
  ctaDesc: "text-gray-400",
  emptyTitle: "text-white",
  emptyDesc: "text-gray-500",
};

/* ────────────────────────────────────────────
   Category section component
   ──────────────────────────────────────────── */
function CategorySection({
  category,
  index,
  theme,
}: {
  category: Category;
  index: number;
  theme: "dark" | "light";
}) {
  const [expanded, setExpanded] = useState(index < 2);
  const m = theme === "dark" ? darkMode : lightMode;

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
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}
          >
            <category.icon className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <h2 className={`font-display font-bold text-2xl ${m.catTitle} transition-colors`}>
              {category.title}
            </h2>
            <p className={`text-sm ${m.catSub} mt-0.5`}>{category.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium ${m.catCount} px-3 py-1 rounded-full`}>
            {category.courses.length} courses
          </span>
          <div
            className={`w-9 h-9 rounded-xl ${m.chevron} flex items-center justify-center transition-colors`}
          >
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
                  className={`group rounded-2xl ${m.card} overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col`}
                >
                  {/* Thumbnail area */}
                  <div
                    className={`relative h-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}
                  >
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

                    {/* Tag badge (Trending / Recommended / New) */}
                    {course.tag === "trending" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-rose-500/90 text-white">
                          <TrendingUp className="w-2.5 h-2.5" />
                          Trending
                        </span>
                      </div>
                    )}
                    {course.tag === "recommended" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-brand-primary/90 text-white">
                          <Award className="w-2.5 h-2.5" />
                          Recommended
                        </span>
                      </div>
                    )}
                    {course.tag === "new" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-emerald-500/90 text-white">
                          <Sparkles className="w-2.5 h-2.5" />
                          New
                        </span>
                      </div>
                    )}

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
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${levelStyle[course.level]}`}
                      >
                        <span
                          className={`inline-block w-1.5 h-1.5 rounded-full ${levelDot[course.level]} mr-1`}
                        />
                        {course.level}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3
                      className={`font-semibold ${m.cardTitle} text-[15px] mb-2 transition-colors leading-snug`}
                    >
                      {course.title}
                    </h3>
                    <p className={`${m.cardDesc} text-xs leading-relaxed mb-3 line-clamp-3 flex-1`}>
                      {course.description}
                    </p>

                    {/* Rating + Instructor */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className={`text-xs font-semibold ${m.starText}`}>
                          {course.rating}
                        </span>
                        <span className={`text-xs ${m.instructor}`}>
                          ({(course.students / 1000).toFixed(1)}k)
                        </span>
                      </div>
                      <span className={`text-xs ${m.instructor}`}>by {course.instructor}</span>
                    </div>

                    {/* Duration */}
                    <div className={`flex items-center gap-1.5 text-xs ${m.cardDuration} mb-3`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {course.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className={`text-[11px] font-medium ${m.cardSkill} px-2 py-0.5 rounded-md`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Enroll Now button */}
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
export default function WebDevelopmentCoursesPage() {
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState<Level | "All">("All");
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("All");
  const [theme, setTheme] = useState<"dark" | "light">("light");

  const m = theme === "dark" ? darkMode : lightMode;
  const totalCourses = categories.reduce((sum, c) => sum + c.courses.length, 0);
  const freeCount = categories.reduce((s, c) => s + c.courses.filter((co) => co.free).length, 0);

  /* Filter courses across categories */
  const filteredCategories =
    activeCat === "All"
      ? categories
      : categories.filter((c) => c.key === activeCat);

  const searchedCategories = filteredCategories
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

  const filteredCount = searchedCategories.reduce((s, c) => s + c.courses.length, 0);

  const levels: (Level | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];
  const catKeys = ["All", ...categories.map((c) => c.key)];
  const catLabels: Record<string, string> = {
    All: "All",
    frontend: "Frontend",
    "frontend-frameworks": "Frameworks",
    backend: "Backend",
    database: "Database",
    fullstack: "Full Stack",
    "modern-web": "Modern",
    "dev-tools": "Dev Tools",
    deployment: "Deploy",
    projects: "Projects",
  };

  return (
    <div className={`min-h-screen ${m.page} pt-20 pb-16 ${theme === "dark" ? "grid-bg" : ""}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* ── Theme toggle ── */}
        <div className="fixed top-20 right-4 z-40">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`w-10 h-10 rounded-xl ${m.chevron} flex items-center justify-center transition-all hover:scale-110`}
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-brand-primary" />
            )}
          </button>
        </div>

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 relative"
        >
          {/* Glow (dark mode only) */}
          {theme === "dark" && (
            <div className="absolute inset-0 bg-glow-purple opacity-30 pointer-events-none" />
          )}

          <div className="relative">
            <div
              className={`inline-flex items-center gap-2 ${
                theme === "dark"
                  ? "bg-brand-primary/10 border border-brand-primary/20 text-brand-primary"
                  : "bg-brand-primary/10 border border-brand-primary/20 text-brand-primary"
              } text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5`}
            >
              <Globe className="w-3.5 h-3.5" />
              Web Development Courses
            </div>

            <h1 className={`font-display font-bold text-5xl md:text-6xl ${m.heroText} mb-4`}>
              Master <span className="gradient-text">Web Development</span>
            </h1>

            <p className={`${m.heroSubtext} text-lg max-w-3xl mx-auto leading-relaxed mb-3`}>
              From your first HTML page to deploying production applications — 54 courses covering
              frontend, backend, full stack, deployment, and real-world projects for placement-ready skills.
            </p>

            <div className={`flex items-center justify-center gap-6 text-sm ${m.statLabel} mt-6`}>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-brand-primary" />
                <span>
                  <span className={`font-semibold ${m.statValue}`}>{totalCourses}</span> Courses
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-brand-secondary" />
                <span>
                  <span className={`font-semibold ${m.statValue}`}>9</span> Categories
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>
                  <span className={`font-semibold ${m.statValue}`}>{freeCount}</span> Free
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-rose-400" />
                <span>
                  <span className={`font-semibold ${m.statValue}`}>
                    {categories.reduce((s, c) => s + c.courses.filter((co) => co.tag === "trending").length, 0)}
                  </span>{" "}
                  Trending
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Filters ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`rounded-2xl ${m.filterBar} p-5 mb-10 sticky top-16 z-30`}
        >
          {/* Search + Level row */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${theme === "dark" ? "text-gray-500" : "text-gray-400"}`} />
              <input
                type="text"
                placeholder="Search courses, skills, or topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm ${m.filterInput} transition-colors`}
              />
            </div>

            {/* Level pills */}
            <div className="flex gap-2 flex-wrap items-center">
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setActiveLevel(l)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeLevel === l ? m.pillActive : m.pillInactive
                  }`}
                >
                  {l}
                </button>
              ))}

              <div className={`w-px h-6 ${theme === "dark" ? "bg-brand-border" : "bg-gray-200"} mx-1 hidden md:block`} />

              <button
                onClick={() => setShowFreeOnly(!showFreeOnly)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  showFreeOnly ? m.freeBtnActive : m.freeBtnInactive
                }`}
              >
                Free Only
              </button>
            </div>
          </div>

          {/* Category filter row */}
          <div className="flex gap-2 flex-wrap mt-4 pt-4 border-t border-brand-border/30">
            {catKeys.map((k) => (
              <button
                key={k}
                onClick={() => setActiveCat(k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCat === k
                    ? "bg-brand-primary text-white shadow-glow-purple"
                    : theme === "dark"
                      ? "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                      : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                }`}
              >
                {catLabels[k]}
              </button>
            ))}
          </div>

          {/* Results info */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-border/50">
            <p className={`text-xs ${m.resultText}`}>
              Showing <span className={`font-medium ${m.resultValue}`}>{filteredCount}</span> of{" "}
              {totalCourses} courses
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
        {searchedCategories.map((cat, i) => (
          <CategorySection key={cat.key} category={cat} index={i} theme={theme} />
        ))}

        {/* Empty state */}
        {searchedCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div
              className={`w-20 h-20 rounded-3xl ${
                theme === "dark" ? "bg-white/5" : "bg-gray-100"
              } flex items-center justify-center mx-auto mb-6`}
            >
              <Search className={`w-8 h-8 ${theme === "dark" ? "text-gray-600" : "text-gray-400"}`} />
            </div>
            <h3 className={`text-xl font-semibold ${m.emptyTitle} mb-2`}>No courses found</h3>
            <p className={`${m.emptyDesc} text-sm mb-6`}>
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveLevel("All");
                setShowFreeOnly(false);
                setActiveCat("All");
              }}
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
          className={`mt-16 relative rounded-3xl overflow-hidden ${m.ctaSection}`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-90" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-40 h-40 border-2 border-white rounded-full" />
            <div className="absolute bottom-4 left-8 w-24 h-24 border-2 border-white rounded-lg rotate-12" />
          </div>
          <div className="relative px-8 py-12 md:py-16 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to Build the Web?
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Join thousands of engineering students mastering web development with Algonexz.
              Start with free courses, build real projects, and get placement-ready.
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

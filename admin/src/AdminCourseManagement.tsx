import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit3, Trash2, Eye, EyeOff, BookOpen } from "lucide-react";
import toast from "react-hot-toast";

const mockCourses = [
  { id: "1", title: "Data Structures & Algorithms Bootcamp", instructor: "Arjun Mehta", level: "INTERMEDIATE", price: 0, published: true, students: 12400, rating: 4.9 },
  { id: "2", title: "System Design for Engineers", instructor: "Priya Sharma", level: "ADVANCED", price: 999, published: true, students: 8700, rating: 4.8 },
  { id: "3", title: "Full-Stack Web Dev with Next.js", instructor: "Rahul Dev", level: "BEGINNER", price: 0, published: true, students: 15200, rating: 4.9 },
  { id: "4", title: "Machine Learning Foundations", instructor: "Dr. Neha Gupta", level: "INTERMEDIATE", price: 1499, published: false, students: 9800, rating: 4.7 },
  { id: "5", title: "DevOps & Cloud Engineering", instructor: "Kiran Reddy", level: "ADVANCED", price: 1999, published: false, students: 4200, rating: 4.6 },
];

export default function AdminCourseManagement() {
  const [courses, setCourses] = useState(mockCourses);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", instructor: "", level: "BEGINNER", price: "0" });

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.instructor.toLowerCase().includes(search.toLowerCase())
  );

  const togglePublish = (id: string) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, published: !c.published } : c)));
    toast.success("Course visibility updated");
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    toast.success("Course deleted");
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse = {
      id: Date.now().toString(),
      title: form.title,
      instructor: form.instructor,
      level: form.level,
      price: Number(form.price),
      published: false,
      students: 0,
      rating: 0,
    };
    setCourses((prev) => [newCourse, ...prev]);
    setShowModal(false);
    setForm({ title: "", instructor: "", level: "BEGINNER", price: "0" });
    toast.success("Course created successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-2xl text-white" style={{ fontFamily: "Space Grotesk" }}>Course Management</h1>
          <p className="text-gray-500 text-sm mt-1">{courses.length} courses total</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" /> New Course
        </button>
      </div>

      <div className="glass rounded-2xl border border-[#1E1E2E] p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#6C63FF]"
          />
        </div>
      </div>

      <div className="glass rounded-2xl border border-[#1E1E2E] overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 border-b border-[#1E1E2E] text-xs text-gray-500 uppercase tracking-wider">
          <span className="col-span-4">Title</span>
          <span className="col-span-2">Instructor</span>
          <span className="col-span-1 text-center">Level</span>
          <span className="col-span-1 text-center">Price</span>
          <span className="col-span-2 text-center">Students</span>
          <span className="col-span-1 text-center">Status</span>
          <span className="col-span-1 text-center">Actions</span>
        </div>
        <div className="divide-y divide-[#1E1E2E]">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-4 md:grid-cols-12 gap-3 items-center px-5 py-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="col-span-3 md:col-span-4 flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{course.title}</p>
                  <p className="text-xs text-yellow-400">★ {course.rating || "—"}</p>
                </div>
              </div>
              <div className="hidden md:block col-span-2 text-xs text-gray-400 truncate">{course.instructor}</div>
              <div className="hidden md:flex col-span-1 justify-center">
                <span className={`text-xs px-2 py-0.5 rounded border ${
                  course.level === "BEGINNER" ? "text-green-400 bg-green-500/10 border-green-500/30" :
                  course.level === "INTERMEDIATE" ? "text-yellow-400 bg-yellow-500/10 border-yellow-500/30" :
                  "text-red-400 bg-red-500/10 border-red-500/30"
                }`}>{course.level}</span>
              </div>
              <div className="hidden md:block col-span-1 text-center text-sm text-white">
                {course.price === 0 ? <span className="text-green-400">Free</span> : `₹${course.price}`}
              </div>
              <div className="hidden md:block col-span-2 text-center text-sm text-gray-300">
                {course.students.toLocaleString()}
              </div>
              <div className="hidden md:flex col-span-1 justify-center">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  course.published ? "text-green-400 bg-green-500/10" : "text-gray-400 bg-gray-500/10"
                }`}>
                  {course.published ? "Published" : "Draft"}
                </span>
              </div>
              <div className="col-span-1 flex items-center justify-center gap-1">
                <button
                  onClick={() => togglePublish(course.id)}
                  className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  title={course.published ? "Unpublish" : "Publish"}
                  aria-label={course.published ? "Unpublish course" : "Publish course"}
                >
                  {course.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button className="p-1.5 text-gray-400 hover:text-cyan-400 transition-colors" aria-label="Edit course">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteCourse(course.id)}
                  className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Delete course"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl border border-[#1E1E2E] p-6 w-full max-w-md"
          >
            <h2 className="font-bold text-xl text-white mb-5">Create New Course</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Title</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Instructor</label>
                <input
                  type="text"
                  required
                  value={form.instructor}
                  onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Level</label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#12121A] border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                  >
                    <option>BEGINNER</option>
                    <option>INTERMEDIATE</option>
                    <option>ADVANCED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-[#1E1E2E] rounded-xl text-sm text-white focus:outline-none focus:border-[#6C63FF]"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 glass border border-[#1E1E2E] text-white text-sm rounded-xl hover:border-[#6C63FF]/50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
                >
                  Create Course
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

const prisma = require("../config/dbConfig");
const { validationResult } = require("express-validator");

/**
 * GET /api/courses
 * List published courses with optional filters
 */
exports.getCourses = async (req, res) => {
  try {
    const { level, tag, search, page = 1, limit = 12 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {
      published: true,
      ...(level && { level: level.toUpperCase() }),
      ...(tag && { tags: { has: tag } }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
    };

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { enrollments: true } } },
      }),
      prisma.course.count({ where }),
    ]);

    res.json({ courses, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    console.error("getCourses error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/courses/:id
 * Get single course with modules
 */
exports.getCourse = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: { lessons: { orderBy: { order: "asc" } } },
        },
        _count: { select: { enrollments: true } },
      },
    });
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json({ course });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/courses
 * Create a course (admin/instructor only)
 */
exports.createCourse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, description, level, price, isPro, tags, instructor, duration } = req.body;
    const course = await prisma.course.create({
      data: { title, description, level, price: Number(price), isPro, tags, instructor, duration },
    });
    res.status(201).json({ course });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/courses/:id/enroll
 * Enroll current user in a course
 */
exports.enrollCourse = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!course) return res.status(404).json({ error: "Course not found" });

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: req.user.id, courseId: req.params.id } },
    });
    if (existing) return res.status(409).json({ error: "Already enrolled" });

    const enrollment = await prisma.enrollment.create({
      data: { userId: req.user.id, courseId: req.params.id },
    });
    res.status(201).json({ enrollment });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * PATCH /api/courses/:id/progress
 * Update enrollment progress
 */
exports.updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;
    const enrollment = await prisma.enrollment.update({
      where: { userId_courseId: { userId: req.user.id, courseId: req.params.id } },
      data: {
        progress: Number(progress),
        completed: Number(progress) >= 100,
      },
    });
    res.json({ enrollment });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

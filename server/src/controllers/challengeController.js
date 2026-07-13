const prisma = require("../config/dbConfig");
const { validationResult } = require("express-validator");

/**
 * GET /api/challenges
 * List problems with filters and pagination
 */
exports.getProblems = async (req, res) => {
  try {
    const { difficulty, category, tag, search, page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {
      published: true,
      ...(difficulty && { difficulty: difficulty.toUpperCase() }),
      ...(category && { category: { equals: category, mode: "insensitive" } }),
      ...(tag && { tags: { has: tag } }),
      ...(search && { title: { contains: search, mode: "insensitive" } }),
    };

    const [problems, total] = await Promise.all([
      prisma.problem.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "asc" },
        select: {
          id: true, title: true, slug: true, difficulty: true,
          category: true, tags: true, acceptance: true, xpReward: true,
        },
      }),
      prisma.problem.count({ where }),
    ]);

    // If user is logged in, attach solved status
    let solvedIds = new Set();
    if (req.user) {
      const solved = await prisma.submission.findMany({
        where: { userId: req.user.id, status: "ACCEPTED" },
        select: { problemId: true },
      });
      solvedIds = new Set(solved.map((s) => s.problemId));
    }

    const enriched = problems.map((p) => ({ ...p, solved: solvedIds.has(p.id) }));
    res.json({ problems: enriched, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    console.error("getProblems error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/challenges/:slug
 * Get problem by slug
 */
exports.getProblem = async (req, res) => {
  try {
    const problem = await prisma.problem.findUnique({
      where: { slug: req.params.slug },
    });
    if (!problem) return res.status(404).json({ error: "Problem not found" });
    res.json({ problem });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/challenges/:id/submit
 * Submit a solution for judging
 */
exports.submitSolution = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { code, language } = req.body;
    const problem = await prisma.problem.findUnique({ where: { id: req.params.id } });
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    // In production: queue to a judge service (e.g. Judge0)
    // For now: simulate a verdict
    const status = "ACCEPTED";
    const runtime = Math.floor(Math.random() * 100) + 10;
    const memory = Math.floor(Math.random() * 50) + 10;

    const submission = await prisma.submission.create({
      data: {
        userId: req.user.id,
        problemId: req.params.id,
        code,
        language,
        status,
        runtime,
        memory,
      },
    });

    // Award XP on first accepted
    if (status === "ACCEPTED") {
      const prevAccepted = await prisma.submission.count({
        where: {
          userId: req.user.id,
          problemId: req.params.id,
          status: "ACCEPTED",
          id: { not: submission.id },
        },
      });
      if (prevAccepted === 0) {
        await prisma.user.update({
          where: { id: req.user.id },
          data: { xp: { increment: problem.xpReward } },
        });
      }
    }

    res.status(201).json({ submission });
  } catch (err) {
    console.error("submitSolution error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/challenges/:id/submissions
 * Get submissions for a problem by current user
 */
exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await prisma.submission.findMany({
      where: { userId: req.user.id, problemId: req.params.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ submissions });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/challenges/daily
 * Get today's daily challenge
 */
exports.getDailyChallenge = async (req, res) => {
  try {
    // Seed daily with date so it's consistent per day
    const count = await prisma.problem.count({ where: { published: true } });
    const day = new Date().getDate() + new Date().getMonth() * 31;
    const skip = day % count;
    const [problem] = await prisma.problem.findMany({
      where: { published: true },
      skip,
      take: 1,
      select: { id: true, title: true, slug: true, difficulty: true, category: true, xpReward: true },
    });
    res.json({ problem: problem || null });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

const prisma = require("../config/dbConfig");

/**
 * GET /api/leaderboard
 * Global leaderboard by XP
 */
exports.getLeaderboard = async (req, res) => {
  try {
    const { period = "all", page = 1, limit = 50 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    // For period filtering, use lastActiveAt date ranges
    let dateFilter = {};
    const now = new Date();
    if (period === "week") {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      dateFilter = { lastActiveAt: { gte: weekAgo } };
    } else if (period === "month") {
      const monthAgo = new Date(now);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      dateFilter = { lastActiveAt: { gte: monthAgo } };
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where: dateFilter,
        skip,
        take: Number(limit),
        orderBy: { xp: "desc" },
        select: {
          id: true,
          name: true,
          username: true,
          avatar: true,
          level: true,
          xp: true,
          streak: true,
          _count: { select: { submissions: true } },
        },
      }),
      prisma.user.count({ where: dateFilter }),
    ]);

    const ranked = users.map((u, i) => ({ ...u, rank: skip + i + 1 }));
    res.json({ leaderboard: ranked, total, page: Number(page) });
  } catch (err) {
    console.error("getLeaderboard error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/leaderboard/rank/:userId
 * Get a specific user's rank
 */
exports.getUserRank = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.userId },
      select: { xp: true },
    });
    if (!user) return res.status(404).json({ error: "User not found" });

    const rank = await prisma.user.count({ where: { xp: { gt: user.xp } } });
    res.json({ rank: rank + 1 });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

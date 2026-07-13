const prisma = require("../config/dbConfig");

/**
 * GET /api/hackathons
 */
exports.getHackathons = async (req, res) => {
  try {
    const { status } = req.query;
    const hackathons = await prisma.hackathon.findMany({
      where: status ? { status: status.toUpperCase() } : {},
      orderBy: { startDate: "asc" },
      include: { _count: { select: { entries: true } } },
    });
    res.json({ hackathons });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/hackathons/:id
 */
exports.getHackathon = async (req, res) => {
  try {
    const hackathon = await prisma.hackathon.findUnique({
      where: { id: req.params.id },
      include: {
        entries: {
          include: { user: { select: { name: true, username: true, avatar: true } } },
          orderBy: { rank: "asc" },
          take: 10,
        },
        _count: { select: { entries: true } },
      },
    });
    if (!hackathon) return res.status(404).json({ error: "Hackathon not found" });
    res.json({ hackathon });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/hackathons/:id/register
 */
exports.registerForHackathon = async (req, res) => {
  try {
    const hackathon = await prisma.hackathon.findUnique({ where: { id: req.params.id } });
    if (!hackathon) return res.status(404).json({ error: "Hackathon not found" });
    if (hackathon.status === "COMPLETED") {
      return res.status(400).json({ error: "Hackathon has ended" });
    }

    const existing = await prisma.hackathonEntry.findUnique({
      where: { hackathonId_userId: { hackathonId: req.params.id, userId: req.user.id } },
    });
    if (existing) return res.status(409).json({ error: "Already registered" });

    const entry = await prisma.hackathonEntry.create({
      data: {
        hackathonId: req.params.id,
        userId: req.user.id,
        teamName: req.body.teamName,
      },
    });

    // Notify user
    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: "Hackathon Registration Confirmed!",
        message: `You're registered for ${hackathon.title}. Good luck!`,
        type: "hackathon",
      },
    });

    res.status(201).json({ entry });
  } catch (err) {
    console.error("registerForHackathon error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * PATCH /api/hackathons/:id/submit
 * Submit project for hackathon
 */
exports.submitProject = async (req, res) => {
  try {
    const { projectUrl, repoUrl } = req.body;
    const entry = await prisma.hackathonEntry.update({
      where: { hackathonId_userId: { hackathonId: req.params.id, userId: req.user.id } },
      data: { projectUrl, repoUrl },
    });
    res.json({ entry });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const prisma = require("../config/dbConfig");

/** Generate JWT token */
const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

/**
 * POST /api/users/register
 * Register a new user
 */
exports.registerUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, username, email, password } = req.body;

  try {
    // Check existing
    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      const field = existing.email === email ? "email" : "username";
      return res.status(409).json({ error: `That ${field} is already taken` });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: { name, username, email, password: hashedPassword },
      select: { id: true, name: true, username: true, email: true, level: true, xp: true, createdAt: true },
    });

    const token = signToken(user.id);

    res.status(201).json({ user, token });
  } catch (err) {
    console.error("registerUser error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * POST /api/users/login
 * Authenticate a user
 */
exports.loginUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Update last active
    await prisma.user.update({
      where: { id: user.id },
      data: { lastActiveAt: new Date() },
    });

    const token = signToken(user.id);
    const { password: _, ...safeUser } = user;

    res.json({ user: safeUser, token });
  } catch (err) {
    console.error("loginUser error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/users/me
 * Get current user profile
 */
exports.getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        badges: { include: { badge: true } },
        certificates: true,
        enrollments: { include: { course: { select: { id: true, title: true, thumbnail: true } } } },
        _count: { select: { submissions: true } },
      },
    });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * PATCH /api/users/me
 * Update current user profile
 */
exports.updateMe = async (req, res) => {
  const { name, bio, github, linkedin, avatar } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { name, bio, github, linkedin, avatar },
      select: { id: true, name: true, username: true, email: true, bio: true, avatar: true, github: true, linkedin: true },
    });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * GET /api/users/:username
 * Get public user profile
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: req.params.username },
      select: {
        id: true,
        name: true,
        username: true,
        avatar: true,
        bio: true,
        level: true,
        xp: true,
        streak: true,
        createdAt: true,
        badges: { include: { badge: true } },
        certificates: true,
        _count: { select: { submissions: true } },
      },
    });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

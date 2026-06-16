const express = require("express");
const { body } = require("express-validator");
const { protect } = require("../middleware/authMiddleware");
const challengeController = require("../controllers/challengeController");

const router = express.Router();

const submitRules = [
  body("code").notEmpty().withMessage("Code is required"),
  body("language").notEmpty().withMessage("Language is required"),
];

// Public (with optional auth for solved status)
router.get("/", (req, res, next) => {
  // Optionally decode token without blocking
  const jwt = require("jsonwebtoken");
  const auth = req.headers.authorization;
  if (auth && auth.startsWith("Bearer ")) {
    try {
      req.user = jwt.verify(auth.split(" ")[1], process.env.JWT_SECRET);
    } catch {}
  }
  next();
}, challengeController.getProblems);

router.get("/daily", challengeController.getDailyChallenge);
router.get("/:slug", challengeController.getProblem);

// Protected
router.post("/:id/submit", protect, submitRules, challengeController.submitSolution);
router.get("/:id/submissions", protect, challengeController.getMySubmissions);

module.exports = router;

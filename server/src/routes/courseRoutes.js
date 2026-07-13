const express = require("express");
const { body } = require("express-validator");
const { protect, allowAccessTo } = require("../middleware/authMiddleware");
const courseController = require("../controllers/courseController");

const router = express.Router();

const courseRules = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("instructor").trim().notEmpty().withMessage("Instructor name required"),
];

// Public
router.get("/", courseController.getCourses);
router.get("/:id", courseController.getCourse);

// Protected
router.post("/", protect, allowAccessTo("ADMIN", "INSTRUCTOR"), courseRules, courseController.createCourse);
router.post("/:id/enroll", protect, courseController.enrollCourse);
router.patch("/:id/progress", protect, courseController.updateProgress);

module.exports = router;

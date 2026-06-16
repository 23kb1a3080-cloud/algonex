const express = require("express");
const { body } = require("express-validator");
const { protect } = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

const router = express.Router();

// Validation rules
const registerRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("username")
    .trim()
    .notEmpty()
    .isLength({ min: 3, max: 20 })
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username must be 3-20 chars, alphanumeric or underscore"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
];

const loginRules = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Public
router.post("/register", registerRules, userController.registerUser);
router.post("/login", loginRules, userController.loginUser);
router.get("/profile/:username", userController.getProfile);

// Protected
router.get("/me", protect, userController.getMe);
router.patch("/me", protect, userController.updateMe);

module.exports = router;

const express = require("express");
const { protect, allowAccessTo } = require("../middleware/authMiddleware");
const certController = require("../controllers/certificateController");

const router = express.Router();

// Public verification
router.get("/verify/:credentialUrl", certController.verifyCertificate);

// Protected
router.get("/me", protect, certController.getMyCertificates);

// Admin only
router.post("/issue", protect, allowAccessTo("ADMIN"), certController.issueCertificate);

module.exports = router;

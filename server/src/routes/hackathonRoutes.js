const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const hackathonController = require("../controllers/hackathonController");

const router = express.Router();

router.get("/", hackathonController.getHackathons);
router.get("/:id", hackathonController.getHackathon);
router.post("/:id/register", protect, hackathonController.registerForHackathon);
router.patch("/:id/submit", protect, hackathonController.submitProject);

module.exports = router;

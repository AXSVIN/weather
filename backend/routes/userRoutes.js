const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getUserProfile } = require("../controllers/userController");

const router = express.Router();

// Get logged-in user's profile
router.get("/profile", protect, getUserProfile);

// Admin-only route
router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin dashboard" });
});

module.exports = router;

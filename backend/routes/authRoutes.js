const express = require("express");
const {
  registerUser,
  loginUser,
  guestLogin,
} = require("../controllers/authController");

const router = express.Router();

// Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/guest", guestLogin);

module.exports = router;

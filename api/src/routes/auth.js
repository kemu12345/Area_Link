// Authentication routes - defines API endpoints for auth
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { signup, login } = require("../controllers/authController");

// @route   POST /api/auth/signup
// @desc    Register a new user (Donor or NGO)
// @access  Public
router.post("/signup", upload.single("panPhoto"), signup);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", login);

module.exports = router;

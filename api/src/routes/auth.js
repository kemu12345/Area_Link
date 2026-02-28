// Authentication routes - defines API endpoints for auth
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const authenticate = require("../middleware/auth");
const { signup, login, changePassword } = require("../controllers/authController");

// @route   POST /api/auth/signup
// @desc    Register a new user (Donor or NGO)
// @access  Public
router.post("/signup", upload.single("panPhoto"), signup);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", login);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put("/change-password", authenticate, changePassword);

module.exports = router;

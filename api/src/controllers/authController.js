// Auth controller - handles HTTP requests/responses for authentication
const {
  validateUserInput,
  checkUserExists,
  processNGOFile,
  prepareUserData,
  createUser,
  generateUserResponse,
  verifyLoginCredentials,
  generateLoginResponse,
  changePassword,
} = require("../services/authService");

// @route   POST /api/auth/signup
// @desc    Register a new user (Donor or NGO)
// @access  Public
const signup = async (req, res) => {
  try {
    const { role, email, phone, password, name, organizationName, panNumber } = req.body;

    // Validate input
    const validation = validateUserInput(role, email, phone, password);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    // Check if user already exists
    const existingCheck = await checkUserExists(email, phone);
    if (existingCheck.exists) {
      return res.status(400).json({
        success: false,
        message: existingCheck.message,
      });
    }

    let ngoData = null;
    
    // Process NGO file upload if role is NGO
    if (role === "ngo") {
      ngoData = await processNGOFile(req.file, organizationName, panNumber);
    }

    // Prepare user data
    const userData = prepareUserData(role, email, phone, password, name, ngoData);

    // Create user
    const user = await createUser(userData);

    // Generate response
    const response = generateUserResponse(user, role, role === "donor");
    
    res.status(201).json(response);
  } catch (error) {
    console.error("Signup error:", error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "User with this email already exists.",
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message || "Server error during registration.",
    });
  }
};

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // Verify credentials
    const user = await verifyLoginCredentials(email, password);

    // Generate response
    const response = generateLoginResponse(user);
    
    res.json(response);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error during login.",
    });
  }
};

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
const changePasswordController = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Validate input
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All password fields are required.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New passwords do not match.",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    // Change password
    const result = await changePassword(req.user._id, currentPassword, newPassword);
    
    res.json(result);
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error during password change.",
    });
  }
};

module.exports = {
  signup,
  login,
  changePassword: changePasswordController,
};

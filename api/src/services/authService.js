// Authentication service - handles all auth business logic
const validator = require("validator");
const User = require("../models/User");
const { generateToken } = require("../utils/tokenUtil");
const { fileToBase64, cleanupFileAfterConversion } = require("../utils/fileUtil");
const path = require("path");

// Validate user input
const validateUserInput = (role, email, phone, password) => {
  // Validate role
  if (!role || !["donor", "ngo"].includes(role)) {
    return {
      valid: false,
      message: "Invalid role. Must be 'donor' or 'ngo'.",
    };
  }

  // Validate common fields
  if (!email || !phone || !password) {
    return {
      valid: false,
      message: "Email, phone, and password are required.",
    };
  }

  // Validate email format
  if (!validator.isEmail(email)) {
    return {
      valid: false,
      message: "Please provide a valid email address.",
    };
  }

  // Validate password length
  if (password.length < 6) {
    return {
      valid: false,
      message: "Password must be at least 6 characters long.",
    };
  }

  return { valid: true };
};

// Check if user already exists
const checkUserExists = async (email, phone) => {
  try {
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return {
        exists: true,
        message: "User with this email already exists.",
      };
    }
    return { exists: false };
  } catch (error) {
    console.error("Error checking user existence:", error);
    return { exists: false, error };
  }
};

// Process NGO file upload
const processNGOFile = async (file, organizationName, panNumber) => {
  if (!organizationName || !panNumber) {
    throw new Error("Organization name and PAN number are required for NGO registration.");
  }

  if (!file) {
    throw new Error("PAN card photo is required for NGO registration.");
  }

  // Convert uploaded file to base64 and store in database
  const filePath = path.join(__dirname, "..", "uploads", "pan-cards", file.filename);
  const base64Image = fileToBase64(filePath);
  
  if (!base64Image) {
    // Clean up uploaded file if conversion fails
    cleanupFileAfterConversion(filePath);
    throw new Error("Error processing PAN card photo. Please try again.");
  }
  
  // Delete the temporary file after converting to base64
  cleanupFileAfterConversion(filePath);
  
  return {
    organizationName: organizationName.trim(),
    panNumber: panNumber.trim().toUpperCase(),
    panPhoto: base64Image,
  };
};

// Prepare user data based on role
const prepareUserData = (role, email, phone, password, name, ngoData) => {
  const userData = {
    role,
    email: email.toLowerCase(),
    phone,
    password, // Will be hashed by User model middleware
  };

  if (role === "donor") {
    if (!name) {
      throw new Error("Name is required for donor registration.");
    }
    userData.name = name.trim();
  } else if (role === "ngo") {
    Object.assign(userData, ngoData);
  }

  return userData;
};

// Create user in database
const createUser = async (userData) => {
  try {
    const user = new User(userData);
    await user.save();
    return user;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// Generate user response
const generateUserResponse = (user, role, includeToken = false) => {
  const userResponse = user.toJSON(); // Removes password automatically
  
  if (includeToken) {
    return {
      success: true,
      message: "Donor account created successfully!",
      token: generateToken(user._id),
      user: userResponse,
    };
  }
  
  if (role === "ngo") {
    return {
      success: true,
      message: "NGO account created successfully! Your documents have been submitted for verification. You will receive an email notification once your account is verified by the admin.",
      requiresVerification: true,
      user: userResponse,
    };
  }
  
  return {
    success: true,
    message: "User registered successfully!",
    user: userResponse,
  };
};

// Verify user login credentials
const verifyLoginCredentials = async (email, password) => {
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new Error("Invalid credentials.");
    }

    // Check if NGO is verified (only for NGOs)
    if (user.role === "ngo" && !user.isVerified) {
      throw new Error("Your NGO account is pending verification. Please wait for admin approval. You will receive an email notification once your account is verified.");
    }

    // Check password - handle both old plain text and new hashed passwords
    let isPasswordValid = false;
    
    // Try bcrypt comparison first (for new users)
    try {
      isPasswordValid = await user.comparePassword(password);
    } catch (error) {
      // If bcrypt fails, try plain text comparison (for old users)
      isPasswordValid = (password === user.password);
    }
    
    if (!isPasswordValid) {
      throw new Error("Invalid credentials.");
    }

    return user;
  } catch (error) {
    console.error("Login verification error:", error);
    throw error;
  }
};

// Generate login response
const generateLoginResponse = (user) => {
  const token = generateToken(user._id);
  const userResponse = user.toJSON(); // Removes password automatically

  return {
    success: true,
    message: "Login successful!",
    token,
    user: userResponse,
  };
};

// Change user password
const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // Find user by ID
    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found.");
    }

    // Verify current password
    let isCurrentPasswordValid = false;
    
    // Try bcrypt comparison first (for new users)
    try {
      isCurrentPasswordValid = await user.comparePassword(currentPassword);
    } catch (error) {
      // If bcrypt fails, try plain text comparison (for old users)
      isCurrentPasswordValid = (currentPassword === user.password);
    }
    
    if (!isCurrentPasswordValid) {
      throw new Error("Current password is incorrect.");
    }

    // Check if new password is same as current
    let isNewPasswordSame = false;
    try {
      isNewPasswordSame = await user.comparePassword(newPassword);
    } catch (error) {
      isNewPasswordSame = (newPassword === user.password);
    }
    
    if (isNewPasswordSame) {
      throw new Error("New password cannot be the same as current password.");
    }

    // Update password (will be hashed by the pre-save hook)
    user.password = newPassword;
    await user.save();

    return {
      success: true,
      message: "Password changed successfully!",
    };
  } catch (error) {
    console.error("Change password error:", error);
    throw error;
  }
};

module.exports = {
  validateUserInput,
  checkUserExists,
  processNGOFile,
  prepareUserData,
  createUser,
  generateUserResponse,
  verifyLoginCredentials,
  generateLoginResponse,
  changePassword,
};

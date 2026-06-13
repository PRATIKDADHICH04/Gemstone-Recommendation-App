const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");
const { getConnectionStatus } = require("../config/db");

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || "supersecretgemstonekey123",
    {
      expiresIn: "30d",
    },
  );
};

/**
 * @desc    Auth admin & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400);
      throw new Error("Please provide both username and password");
    }

    if (!getConnectionStatus()) {
      // Allow fallback login in offline mode
      if (username === "admin" && password === "admin123") {
        return res.json({
          _id: "fallback-admin-id",
          username: "admin",
          token: generateToken("fallback-admin-id"),
        });
      } else {
        res.status(401);
        throw new Error(
          "Invalid offline credentials. Please use admin / admin123",
        );
      }
    }

    const admin = await Admin.findOne({ username });

    if (admin && (await admin.matchPassword(password))) {
      res.json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401);
      throw new Error("Invalid username or password");
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current admin profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getAdminProfile = async (req, res, next) => {
  try {
    res.json({
      _id: req.admin._id,
      username: req.admin.username,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginAdmin,
  getAdminProfile,
};

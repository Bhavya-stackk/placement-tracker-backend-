const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");

// @route  POST /api/auth/register
// @access Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error("Password must be at least 6 characters long");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    res.status(400);
    throw new Error("An account with this email already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
  });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
});

// @route  POST /api/auth/login
// @access Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide email and password");
  }

  // password has select:false in the schema, so we explicitly ask for it here
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
});

// @route  GET /api/auth/profile
// @access Private
const getProfile = asyncHandler(async (req, res) => {
  // req.user is set by the auth middleware
  res.json(req.user);
});

// @route  PUT /api/auth/profile
// @access Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, college, branch, graduationYear, skills } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (name !== undefined) user.name = name;
  if (college !== undefined) user.college = college;
  if (branch !== undefined) user.branch = branch;
  if (graduationYear !== undefined) user.graduationYear = graduationYear;
  if (skills !== undefined) {
    // allow skills to arrive as an array OR a comma-separated string from a form input
    user.skills = Array.isArray(skills)
      ? skills
      : String(skills)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
  }

  const updatedUser = await user.save();
  res.json(updatedUser);
});

// @route  PUT /api/auth/dsa
// @access Private
const updateDSA = asyncHandler(async (req, res) => {
  const { easy, medium, hard } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const clean = (val, fallback) => {
    const num = Number(val);
    return Number.isFinite(num) && num >= 0 ? num : fallback;
  };

  user.dsa.easy = clean(easy, user.dsa.easy);
  user.dsa.medium = clean(medium, user.dsa.medium);
  user.dsa.hard = clean(hard, user.dsa.hard);

  const updatedUser = await user.save();
  res.json(updatedUser);
});

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  updateDSA,
};

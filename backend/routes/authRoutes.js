const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  updateDSA,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Note: JWT auth is stateless, so "logout" doesn't need a server route.
// The frontend simply deletes the stored token. See AuthContext.jsx.

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/dsa", protect, updateDSA);

module.exports = router;

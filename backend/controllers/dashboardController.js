const Company = require("../models/Company");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

// @route  GET /api/dashboard
// @access Private
const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [totalCompanies, pendingTasks, upcomingInterviews] = await Promise.all([
    Company.countDocuments({ user: userId }),
    Task.countDocuments({ user: userId, completed: false }),
    Company.countDocuments({ user: userId, status: "Interview Scheduled" }),
  ]);

  const dsaSolved =
    (req.user.dsa?.easy || 0) +
    (req.user.dsa?.medium || 0) +
    (req.user.dsa?.hard || 0);

  res.json({
    name: req.user.name,
    totalCompanies,
    pendingTasks,
    upcomingInterviews,
    dsaSolved,
    dsaBreakdown: req.user.dsa,
  });
});

module.exports = { getDashboardStats };

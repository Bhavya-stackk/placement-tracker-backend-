const Company = require("../models/Company");
const { STATUS_VALUES } = require("../models/Company");
const asyncHandler = require("../utils/asyncHandler");

// @route  GET /api/companies?search=xyz
// @access Private
const getCompanies = asyncHandler(async (req, res) => {
  const { search } = req.query;

  const query = { user: req.user._id };

  if (search && search.trim() !== "") {
    // case-insensitive partial match on company name or role
    query.$or = [
      { companyName: { $regex: search, $options: "i" } },
      { role: { $regex: search, $options: "i" } },
    ];
  }

  const companies = await Company.find(query).sort({ dateApplied: -1 });
  res.json(companies);
});

// @route  POST /api/companies
// @access Private
const createCompany = asyncHandler(async (req, res) => {
  const { companyName, role, dateApplied, status } = req.body;

  if (!companyName || !role || !dateApplied) {
    res.status(400);
    throw new Error("Company name, role and date applied are required");
  }

  if (status && !STATUS_VALUES.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${STATUS_VALUES.join(", ")}`);
  }

  const company = await Company.create({
    user: req.user._id,
    companyName,
    role,
    dateApplied,
    status: status || "Applied",
  });

  res.status(201).json(company);
});

// @route  PUT /api/companies/:id
// @access Private
const updateCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);

  if (!company) {
    res.status(404);
    throw new Error("Company entry not found");
  }

  // make sure users can only edit their own entries
  if (company.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to edit this entry");
  }

  const { companyName, role, dateApplied, status } = req.body;

  if (status && !STATUS_VALUES.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${STATUS_VALUES.join(", ")}`);
  }

  if (companyName !== undefined) company.companyName = companyName;
  if (role !== undefined) company.role = role;
  if (dateApplied !== undefined) company.dateApplied = dateApplied;
  if (status !== undefined) company.status = status;

  const updatedCompany = await company.save();
  res.json(updatedCompany);
});

// @route  DELETE /api/companies/:id
// @access Private
const deleteCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);

  if (!company) {
    res.status(404);
    throw new Error("Company entry not found");
  }

  if (company.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this entry");
  }

  await company.deleteOne();
  res.json({ message: "Company entry deleted", _id: req.params.id });
});

module.exports = {
  getCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
};

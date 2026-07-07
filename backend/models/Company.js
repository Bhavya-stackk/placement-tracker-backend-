const mongoose = require("mongoose");

const STATUS_VALUES = [
  "Applied",
  "OA",
  "Cleared",
  "Interview Scheduled",
  "Selected",
  "Rejected",
];

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    companyName: { type: String, required: [true, "Company name is required"], trim: true },
    role: { type: String, required: [true, "Role is required"], trim: true },
    dateApplied: { type: Date, required: [true, "Date applied is required"] },
    status: {
      type: String,
      enum: STATUS_VALUES,
      default: "Applied",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
module.exports.STATUS_VALUES = STATUS_VALUES;

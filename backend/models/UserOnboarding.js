const mongoose = require("mongoose");

const userOnboardingSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  age: {
    type: Number,
    required: true,
    min: 18
  },

  country: {
    type: String,
    required: true
  },

  conditions: {
    type: [String],
    enum: [
      "diabetes",
      "highBloodPressure",
      "sleepApnea",
      "heartDisease",
      "none"
    ]
  },

  diabetesControl: {
    type: String,
    enum: ["yes", "no"]
  },

  cardiacEventLast12Months: {
    type: String,
    enum: ["yes", "no"]
  },

  selectedPlan: {
    type: String,
    enum: ["monthly", "quarterly", "annual"]
  },

  eligibility: {
    type: String,
    enum: ["pending", "eligible", "ineligible"],
    default: "pending"
  },

  status: {
    type: String,
    enum: ["in_progress", "completed"],
    default: "in_progress"
  },

  currentStep: {
    type: Number,
    default: 1
  }

}, { timestamps: true });

module.exports = mongoose.model("UserOnboarding", userOnboardingSchema);
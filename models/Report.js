const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    vulnerabilityType: {
      type: String,
      required: true
    },

    target: {
      type: String,
      required: true
    },

    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low"
    },

    status: {
      type: String,
      enum: [
        "submitted",
        "triaged",
        "accepted",
        "resolved",
        "duplicate",
        "rejected"
      ],
      default: "submitted"
    },

    researcher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program",
      required: true
    },

    reward: {
      type: Number,
      default: 0
    },

    analystNotes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
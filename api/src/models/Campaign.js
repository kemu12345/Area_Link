const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    ngo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      required: true,
      enum: ["Disaster Relief", "Education", "Healthcare", "Basic Needs", "Infrastructure"],
    },
    location: {
      type: String,
      required: true,
    },
    goal: {
      type: Number,
      required: true,
      min: 1,
    },
    raised: {
      type: Number,
      default: 0,
      min: 0,
    },
    urgency: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
    image: {
      type: String, // Base64 encoded image data
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Active", "Suspended", "Completed"],
      default: "Pending",
    },
    verified: {
      type: Boolean,
      default: false,
    },
    donors: {
      type: Number,
      default: 0,
    },
    updates: [
      {
        title: String,
        content: String,
        images: [String],
        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for search
campaignSchema.index({ title: "text", description: "text", location: "text" });

module.exports = mongoose.model("Campaign", campaignSchema);


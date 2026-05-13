const mongoose = require("mongoose");

const userGoalsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    stepsGoal: {
      type: Number,
      default: 10000
    },

    waterGoal: {
      type: Number, // liters
      default: 6
    },

    sleepGoal: {
      type: Number, // hours
      default: 8
    },

    caloriesGoal: {
      type: Number,
      default: 500
    },

    gymGoal: {
      type: Number, // sessions per day
      default: 1
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserGoals", userGoalsSchema);

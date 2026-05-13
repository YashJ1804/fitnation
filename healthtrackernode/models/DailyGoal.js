const mongoose = require("mongoose");

const dailyGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true
    },
    day: {
      type: String // Mon, Tue
    },
    stepsGoal: Number,
    sleepGoal: Number,
    waterGoal: Number,
    caloriesGoal: Number,
    gymGoal: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("DailyGoal", dailyGoalSchema);

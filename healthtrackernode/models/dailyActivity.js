const express = require("express");
const router = express.Router();

const DailyActivity = require("../models/DailyActivity");
const DailyGoal = require("../models/DailyGoal");

/* ---------------------------------------
   SAVE / UPDATE TODAY'S ACTIVITY
---------------------------------------- */
router.post("/activity/today", async (req, res) => {
  try {
    const {
      userId,
      stepsDone,
      waterDone,
      sleepDone,
      caloriesDone,
      gymDone
    } = req.body;

    const today = new Date();
    const date = today.toISOString().split("T")[0];
    const day = today.toLocaleDateString("en-US", { weekday: "short" });

    let activity = await DailyActivity.findOne({ userId, date });

    if (activity) {
      activity.stepsDone = stepsDone;
      activity.waterDone = waterDone;
      activity.sleepDone = sleepDone;
      activity.caloriesDone = caloriesDone;
      activity.gymDone = gymDone;
      await activity.save();
    } else {
      activity = await DailyActivity.create({
        userId,
        date,
        day,
        stepsDone,
        waterDone,
        sleepDone,
        caloriesDone,
        gymDone
      });
    }

    res.json({
      success: true,
      message: "Today's activity saved",
      activity
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

/* ---------------------------------------
   SAVE / UPDATE TODAY'S GOALS
---------------------------------------- */
router.post("/goals/today", async (req, res) => {
  try {
    const {
      userId,
      stepsGoal,
      waterGoal,
      sleepGoal,
      caloriesGoal,
      gymGoal
    } = req.body;

    const today = new Date();
    const date = today.toISOString().split("T")[0];
    const day = today.toLocaleDateString("en-US", { weekday: "short" });

    let goal = await DailyGoal.findOne({ userId, date });

    if (goal) {
      goal.stepsGoal = stepsGoal;
      goal.waterGoal = waterGoal;
      goal.sleepGoal = sleepGoal;
      goal.caloriesGoal = caloriesGoal;
      goal.gymGoal = gymGoal;
      await goal.save();
    } else {
      goal = await DailyGoal.create({
        userId,
        date,
        day,
        stepsGoal,
        waterGoal,
        sleepGoal,
        caloriesGoal,
        gymGoal
      });
    }

    res.json({
      success: true,
      message: "Today's goals saved",
      goal
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

/* ---------------------------------------
   GET TODAY'S PROGRESS (GOAL vs DONE)
---------------------------------------- */
router.get("/activity/today/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const date = new Date().toISOString().split("T")[0];

    const activity = await DailyActivity.findOne({ userId, date });
    const goal = await DailyGoal.findOne({ userId, date });

    if (!activity || !goal) {
      return res.json({
        success: false,
        message: "Today's goal or activity not found"
      });
    }

    const calcPercent = (done, goal) =>
      goal > 0 ? Math.min(Math.round((done / goal) * 100), 100) : 0;

    res.json({
      success: true,
      data: {
        steps: {
          goal: goal.stepsGoal,
          done: activity.stepsDone,
          percent: calcPercent(activity.stepsDone, goal.stepsGoal)
        },
        water: {
          goal: goal.waterGoal,
          done: activity.waterDone,
          percent: calcPercent(activity.waterDone, goal.waterGoal)
        },
        sleep: {
          goal: goal.sleepGoal,
          done: activity.sleepDone,
          percent: calcPercent(activity.sleepDone, goal.sleepGoal)
        },
        calories: {
          goal: goal.caloriesGoal,
          done: activity.caloriesDone,
          percent: calcPercent(activity.caloriesDone, goal.caloriesGoal)
        },
        gym: {
          goal: goal.gymGoal,
          done: activity.gymDone,
          percent: calcPercent(activity.gymDone, goal.gymGoal)
        }
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

/* ---------------------------------------
   GET WEEKLY ACTIVITY (LAST 7 DAYS)
---------------------------------------- */
router.get("/activity/week/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const today = new Date();
    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 6);

    const activities = await DailyActivity.find({
      userId,
      createdAt: {
        $gte: lastWeek,
        $lte: today
      }
    }).sort({ createdAt: 1 });

    res.json({
      success: true,
      weekData: activities
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

module.exports = router;

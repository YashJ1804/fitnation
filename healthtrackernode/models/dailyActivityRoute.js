const express = require("express");
const router = express.Router();
const DailyActivity = require("./dailyActivity");

// SAVE OR UPDATE TODAY'S ACTIVITY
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
const UserGoals = require("./userGoals");

// GET TODAY'S ACTIVITY WITH PERCENTAGES
router.get("/activity/today/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const today = new Date();
    const date = today.toISOString().split("T")[0];

    const activity = await DailyActivity.findOne({ userId, date });
    const goals = await UserGoals.findOne({ userId });

    if (!activity || !goals) {
      return res.json({
        success: false,
        message: "No activity or goals found for today"
      });
    }

    const percent = (done, goal) =>
      goal > 0 ? Math.min(Math.round((done / goal) * 100), 100) : 0;

    res.json({
      success: true,
      data: {
        steps: {
          done: activity.stepsDone,
          goal: goals.stepsGoal,
          percent: percent(activity.stepsDone, goals.stepsGoal)
        },
        water: {
          done: activity.waterDone,
          goal: goals.waterGoal,
          percent: percent(activity.waterDone, goals.waterGoal)
        },
        sleep: {
          done: activity.sleepDone,
          goal: goals.sleepGoal,
          percent: percent(activity.sleepDone, goals.sleepGoal)
        },
        calories: {
          done: activity.caloriesDone,
          goal: goals.caloriesGoal,
          percent: percent(activity.caloriesDone, goals.caloriesGoal)
        },
        gym: {
          done: activity.gymDone,
          goal: goals.gymGoal,
          percent: percent(activity.gymDone, goals.gymGoal)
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

// GET WEEKLY ACTIVITY (LAST 7 DAYS)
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

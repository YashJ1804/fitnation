import React, { useState } from "react";

const TodayActivityForm = ({ userId, onSaved }) => {
  const [activity, setActivity] = useState({
    stepsDone: "",
    waterDone: "",
    sleepDone: "",
    caloriesDone: "",
    gymDone: 0
  });

  const handleChange = (e) => {
    setActivity({
      ...activity,
      [e.target.name]: Number(e.target.value)
    });
  };

  const saveActivity = async () => {
    await fetch("http://localhost:5000/api/activity/today", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...activity })
    });

    alert("Today's activity saved");

    onSaved && onSaved(); // 🔥 THIS LINE IS IMPORTANT
  };

  return (
    <div>
      <input name="stepsDone" placeholder="Steps" onChange={handleChange} />
      <input name="waterDone" placeholder="Water (liters)" onChange={handleChange} />
      <input name="sleepDone" placeholder="Sleep (hours)" onChange={handleChange} />
      <input name="caloriesDone" placeholder="Calories" onChange={handleChange} />
      <input name="gymDone" placeholder="Gym (0 or 1)" onChange={handleChange} />

      <button onClick={saveActivity}>Save Activity</button>
    </div>
  );
};

export default TodayActivityForm;

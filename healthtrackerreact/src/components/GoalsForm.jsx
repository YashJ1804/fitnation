import React, { useState } from "react";

const GoalsForm = ({ userId, onSaved }) => {
  const [editing, setEditing] = useState(false);

  const [goals, setGoals] = useState({
    stepsGoal: 10000,
    sleepGoal: 8,
    waterGoal: 2,
    caloriesGoal: 500,
    gymGoal: 1
  });

  const handleChange = (e) => {
    setGoals({
      ...goals,
      [e.target.name]: Number(e.target.value)
    });
  };

  const saveGoals = async () => {
    await fetch("http://localhost:5000/api/goals/today", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...goals })
    });

    setEditing(false);
    onSaved && onSaved();
    alert("Today's goals saved");
  };

  return (
    <div>
      {!editing ? (
        <>
          <p>👣 Steps: {goals.stepsGoal}</p>
          <p>😴 Sleep: {goals.sleepGoal} hrs</p>
          <p>💧 Water: {goals.waterGoal} L</p>
          <p>🔥 Calories: {goals.caloriesGoal}</p>
          <p>🏋️ Gym: {goals.gymGoal ? "Yes" : "No"}</p>

          <button onClick={() => setEditing(true)}>
            ✏️ Edit Today’s Goals
          </button>
        </>
      ) : (
        <>
          <input
            name="stepsGoal"
            placeholder="Steps"
            value={goals.stepsGoal}
            onChange={handleChange}
          />
          <input
            name="sleepGoal"
            placeholder="Sleep (hrs)"
            value={goals.sleepGoal}
            onChange={handleChange}
          />
          <input
            name="waterGoal"
            placeholder="Water (L)"
            value={goals.waterGoal}
            onChange={handleChange}
          />
          <input
            name="caloriesGoal"
            placeholder="Calo"
            value={goals.caloriesGoal}
            onChange={handleChange}
          />
          <input
            name="gymGoal"
            placeholder="Gym (0/1)"
            value={goals.gymGoal}
            onChange={handleChange}
          />

          <button onClick={saveGoals}>💾 Save Goals</button>
        </>
      )}
    </div>
  );
};

export default GoalsForm;

import { useState } from "react";

const Goals = () => {
  const [goals, setGoals] = useState(0);

  const handleGoalsCount = () => {
    setGoals(goals + 1);
  };

  return (
    <div>
      <p>---------------------------------</p>
      <h2>Goals count : {goals}</h2>
      <button onClick={handleGoalsCount}>Goal</button>
    </div>
  );
};

export default Goals;

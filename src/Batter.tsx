import { useState } from "react";

const Batter = () => {
  const [run, setRun] = useState(0);

  const handleRuns = () => {
    setRun(run + 1);
  };

  const handleAddSix = () => {
    setRun(run + 6);
  };

  return (
    <div>
      <h2>Score: {run}</h2>
      <button onClick={handleRuns}>Add 1</button>
      <button onClick={handleAddSix}>Add 6</button>
    </div>
  );
};

export default Batter;

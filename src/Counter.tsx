import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  const handleAddToCart = () => {};
  setCounter(counter + 1);

  return (
    <div>
      <p>-----------------------------</p>
      <h2>Counter</h2>
      <p>Current value: {counter}</p>
      <button onClick={handleAddToCart}>Increase</button>
    </div>
  );
};

export default Counter;

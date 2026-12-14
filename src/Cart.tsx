import { useState } from "react";

const Cart = () => {
  //   let counter = 0;

  const handleAddToCart = (count: number) => {
    setCount(count + 2);
  };

  const [count, setCount] = useState("0");

  return (
    <div>
      <h3>Shopping cart</h3>
      <p>Items in the cart: {count}</p>
      <button onClick={() => handleAddToCart("10")}>Add</button>
    </div>
  );
};

export default Cart;

import { useState } from "react";

const Cart = () => {
  //   let counter = 0;

  const handleAddToCart2 = () => {
    setCount(count + 2);
  };

  const [count, setCount] = useState(0);

  return (
    <div>
      <p>-------------------------</p>
      <h3>Shopping cart</h3>
      <p>Items in the cart: {count}</p>
      <button onClick={handleAddToCart2}>Add</button>
    </div>
  );
};

export default Cart;

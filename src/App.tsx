// import Cart from "./Cart";
// import Counter from "./Counter";

// import Batter from "./Batter";
// import Goals from "./Goals";
import { Suspense } from "react";
import Users from "./Users";

const usersDataPromise = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  return data;
};

const App = () => {
  // const handleClick = () => {
  //   alert("Click me 2 clicked");
  // };

  // const handleAddToCart = (id:number) => {
  //   alert("Buying item "+  id);
  // };

  return (
    <div>
      <Suspense fallback={<div>Loading......</div>}>
        <UsersusersDataPromise ={usersDataPromise}/>
      </Suspense>
      {/* <Batter />
      <Goals /> */}
      {/* <Cart />

      <Counter /> */}
      {/* <h2>Explore react event state</h2>

      <button>Click Me</button>
      <button onClick={handleClick}>Click me 2</button>

       **ছোট ফাংশান থাকলে এভাবে লেখা যায়। এটা সাধারনত লিখবো না 
      <button onClick={() => alert("click me btn 3")}>Click me 3</button>

      <button onClick={() => handleAddToCart(200)}>Buy This</button> */}
    </div>
  );
};

export default App;

/**
 * *core concepts of REACT
 * 1. Component
 * 2. JSX
 * 3. Props
 * 4. Events
 * 5. State
 *
 *
 *
 */

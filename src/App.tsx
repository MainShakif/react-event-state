import Cart from "./Cart";

const App = () => {
  // const handleClick = () => {
  //   alert("Click me 2 clicked");
  // };

  // const handleAddToCart = (id:number) => {
  //   alert("Buying item "+  id);
  // };

  return (
    <div>
      <Cart />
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

import { useState } from "react";
import "./App.css";


const CounterApp = () => {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  function increaseByFive() {
    setCount(count + 5);
  }

  function decreaseByFive() {
    if (count >= 5) {
      setCount(count - 5);
    } else {
      setCount(0);
    }
  }

  const parity = count % 2 === 0 ? "Count is even" : "Count is odd";

  return (
    <div className="counter-container">
      <h2>Counter App</h2>
      <h1>Count: {count}</h1>
      <p>{parity}</p>

      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={reset}>Reset</button>

      <br /><br />

      <button onClick={increaseByFive}>➕ Increase by 5</button>
      <button onClick={decreaseByFive}>➖ Decrease by 5</button>
    </div>
  );
};

export default CounterApp;

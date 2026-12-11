import { useState } from "react";
import "./app.css"
function App() {
  const [count, setCount] = useState(0);
  const increament = () => {
    setCount(count + 1);
  };
  const decreament = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0)
  }
  return (
    <>
    <div className="counter-div">
      <h1>Tasbeeh Counter</h1>
      <h2>{count}</h2>
      <div className="button-div">
      <button onClick={increament}>Increament</button>
      <button onClick={decreament}>Decreament</button>
      </div>
      </div>
    </>
  );
}

export default App;

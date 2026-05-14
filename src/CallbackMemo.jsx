import { useState, useCallback } from "react";
import CallbackChild from "./CallbackChild";
// import { ErrorBoundary } from "react-error-boundary";

function CallbackMemo() {
  const [count, setCount] = useState(0); //initial the count value to 0

  const handleClick = useCallback(() => {   //callback syntax which connecting to the handleClick
    console.log("Button Clicked");   //to display in the console
  }, []);   //to stop redendering until the button is clicked alone

  return (
    <div>
      <h1>useCallback Example</h1>
      <button onClick={() => setCount(count + 1)}> 
        Count: {count}
      </button>

      <CallbackChild handleClick={handleClick} />
    </div>
  );
}
export default CallbackMemo;
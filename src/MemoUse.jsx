import { useState, useMemo } from "react";
function MemoUse() {
  const [count, setCount] = useState(0);   //count state default value 0
  const [dark, setDark] = useState(false); //dark = false so default is white background

  const expensiveCalculation = (num) => {   //passing the number as a parameter
    console.log("Calculating...");

    for (let i = 0; i < 1000000000; i++) {}  //to take value of the count and calculating

    return num * 2;                      //multiply the count value * 2 
  };
  const result = useMemo(() => {
    return expensiveCalculation(count); //result after the calculation
  }, [count]);  //to stop rendering when the count button click is stopped
  return (
    <div
      style={{
        background: dark ? "black" : "white",
        color: dark ? "white" : "black",
        padding: "20px"
      }}
    >
      <h1>useMemo Example</h1>

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <h2>Result: {result}</h2>
    </div>
  );
}
export default MemoUse;
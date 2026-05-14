import React from "react";

function CallbackChild({ handleClick }) {
  console.log("Child Rendered");

  return (
    <div>
      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default React.memo(CallbackChild);
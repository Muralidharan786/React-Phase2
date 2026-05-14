import React from "react";

function MemoChild({ name }) {
  console.log("Child Rendered");

  return (
    <div>
      <h2>Child Component</h2>
      <p>Name: {name}</p>
    </div>
  );
}

export default React.memo(MemoChild);
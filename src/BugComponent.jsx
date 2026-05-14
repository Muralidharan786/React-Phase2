import React from "react";

function BugComponent() {
  throw new Error("Application crashed!"); //it will throw the error 

  return <h1>Hello</h1>;    //this will display only when there is no error
}
export default BugComponent;
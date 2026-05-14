
import React from "react";

function Uncontrolled() {  
    // Step 1: Create a reference for the input element
    const inputRef = React.useRef();  
    
    // Step 2: Handle button click
    const onChange = () => {    
        alert(inputRef.current.value);  
    };  
    
    // Step 3: Render input with ref and button
    return (    
    <>      
        <input type="text" ref={inputRef} />      
        <button onClick={onChange}>Submit</button>    
    </>  
    );
}

export default Uncontrolled;
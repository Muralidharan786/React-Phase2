import { useState } from "react";  //import useState method (we are going to use this method)

export default function MultiForm() {    //creating function called MultiForm
  const [data, setData] = useState({});  //use the useState method and declare the cs & us

  const handleChange = e =>     //store all the 3 data in 1 common name called data
    setData({ ...data, [e.target.name]: e.target.value }); //instead of store 3 different variable we give common name

  const handleSubmit = e => {   //once the data is submitted we want to print that in the console page
    e.preventDefault();         //to prevent the page reload or refresh automatically
    console.log(data);};        //to receive all the data at a time 

  return (  
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={handleChange} /> 
      <input name="email" onChange={handleChange} />
      <input name="password" onChange={handleChange} />
      <button>Submit</button>
    </form>
  );
}

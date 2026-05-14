import { useState } from "react";

function Validation() {
  const [data, setData] = useState({    //initial value is an empty object
    name: "", 
    email: "",
    password: ""
  });

  const [error, setError] = useState(""); //use the useState method to receive the error

  const handleChange = (e) => {
    setData({
      ...data,                          //spread operator to take the values like an array
      [e.target.name]: e.target.value  //Represents the user input field.
    });
  };

  const handleSubmit = (e) => {  
    e.preventDefault();    //Stops page refresh.Normally forms reload the page after submit.React prevents that.

    if (!data.name || !data.email || !data.password) {
      return setError("All fields are required");
    }

    if (!data.email.includes("@")) {
      return setError("Invalid email");
    }

    if (data.password.length < 6) {
      return setError("Password too short");
    }

    setError("");
    console.log(data);
    alert("Form submitted successfully!"); 
  };

  return (
    <div>
      <h2>Form Validation</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={data.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={data.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={data.password}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Validation;
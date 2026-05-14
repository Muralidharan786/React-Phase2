import { useNavigate } from "react-router-dom";

function Navi() {
  const navigate = useNavigate(); //declaring the useNavigate() method

  const handleLogin = () => {    //eventhandler function
    // login logic
    navigate("/dashboard"); //redirecting to the page
    navigate("/login", { replace: true }); //it is replacing the previous page with the new one
  };

  return <button onClick={handleLogin}>Login</button>;
}

export default Navi;
import { useContext } from "react";
import { AppContext } from "./AppContext";

function Profile() {
  const user = useContext(AppContext);

  return <h2>Welcome, {user}</h2>;
}

export default Profile;
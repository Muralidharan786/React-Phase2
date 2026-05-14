import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Users from "./Users";
const usersLoader = async () => {               
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  return response.json(); //store it in the json
};
const router = createBrowserRouter([     //new router creation
  {
    path: "/",                             //specifying the path for the home page
    element: <h1>Home Page</h1>,
  },
  {
    path: "/users",                         //specifying the path for the users data
    element: <Users />,
    loader: usersLoader,
  },
]);
function DataLoader() {
  return <RouterProvider router={router} />;
}
export default DataLoader;
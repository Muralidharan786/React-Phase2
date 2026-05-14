import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Users from "./Users";
import ErrorPage from "./ErrorPage";

const router = createBrowserRouter([
    
  {
    path: "/users",
    element: <Users />,
    loader: async () => {
      throw new Error("Failed to load users"); //this will display the error only for the /users path
    },

    errorElement: <ErrorPage />, //to display it to the users as fallback UI
  },
]);

function ErrorHandling() {
  return <RouterProvider router={router} />;
}
export default ErrorHandling;
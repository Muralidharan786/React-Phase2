 import { useRouteError } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();

  return (
    <div>
      <h2>Oops! Something went wrong</h2>
      <p>{error.message}</p>
    </div>
  );
}

export default ErrorPage;


import React from "react";
function ErrorFallback({ error, resetErrorBoundary }) {  //to show the error(error), to retry the error check)
  return (
    <div>
      <h2>Something went wrong </h2>

      <p style={{ color: "red" }}>  
        {error.message}
      </p>

      <button onClick={resetErrorBoundary}>
        Try Again
      </button>
    </div>
  );
}

export default ErrorFallback;
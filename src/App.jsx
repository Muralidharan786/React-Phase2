import { useState } from 'react'
import { ErrorBoundary } from "react-error-boundary";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LocationDisplay from './LocationDisplay.jsx'
import Profile from './Profile.jsx'
import BugComponent from "./BugComponent";
import ErrorFallback from "./ErrorFallback";
import MemoChild from './MemoChild.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>React Memo Example</h1>
      {/* <Profile />
      <ErrorBoundary FallbackComponent={ErrorFallback}
      onReset={() => {
        console.log("Retry Clicked");
      }}>
        <BugComponent />
      </ErrorBoundary> */}

      <button onClick = { () => setCount(count+1)}>
        Count: {count} </button>
        <MemoChild name = "John"/>
      </>
  );
}
export default App;

import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import { useLoaderData } from "react-router-dom";
import './index.css'
import App from './App.jsx'
// import Param from './Param.jsx'
// import Params from './Params.jsx'
// import DataLoader from './DataLoader.jsx'
// import Navi from './Navi.jsx'
// import ErrorHandling from './ErrorHandling.jsx'
import Controlled from './Controlled.jsx';
// import Uncontrolled from './Uncontrolled.jsx';
// import Form from './Form.jsx';
import MultiForm from './MultiForm.jsx';
// import Validation from './Validation.jsx';
import ValidationHook from './ValidationHook.jsx';
import { AppProvider } from './AppContext.jsx';
import Validation from './Validation.jsx';
import MemoUse from './MemoUse.jsx';
import CallbackMemo from './CallbackMemo.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   {/* <Controlled /> */}
   {/* <Form /> */}
      {/* <MultiForm /> */}
      {/* <Validation /> */}
    {/* <AppProvider> */}
      {/* <MemoUse /> */}
      <CallbackMemo />
    {/* </AppProvider> */}
    
     {/* <ValidationHook /> */}
</React.StrictMode>
    );
{/* <BrowserRouter>
  <Navi />
  </BrowserRouter>
    <Params />
     <DataLoader /> 
     <ErrorHandling />
    <Uncontrolled />
    <Form />
 
    <Validation /> */}
   

// import Root from './pages/Root.jsx'
// import Home from './pages/Home.jsx'
// import About from './pages/About.jsx'
// import Contact from './pages/Contact.jsx'
// import NoPage from './pages/NoPage.jsx'
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Root />,
//     children: [
//       {index:true, element: <Home />},
//       {path: "about", element: <About />},
//       {path: "contact", element: <Contact />},
//       {path: "*", element: <NoPage />}
//     ]
//   }
// ]);
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//       <RouterProvider router={router} /> 
//   </StrictMode>
// );



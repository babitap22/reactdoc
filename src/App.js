import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import About from "./Components/About";
import About from "./Components/Error";

import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { Contact } from "./Components/Contact";

const App = () => {
  return (
    <div className="container">
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
        errorElement: <Error />
      },
      {
        path: "/about",
        element: <About />,
        errorElement: <Error />
      },
      {
        path: "/concact",
        element: <Contact />,
        errorElement: <Error />
      },
      {
        path: "/resturent/:resId",
        element: <ResturentMenu />,
        errorElement: <Error />
      },
      
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);

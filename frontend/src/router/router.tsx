import { createBrowserRouter } from "react-router-dom";
import User from "../app/User";
import TravelLoader from "../loader/TravelLoader";
import App from "../app/App";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
    },
    {
      path: "/users",
      element: <User />,
    },
    {
      path: "/loader",
      element: <TravelLoader />,
    },
  ]);
  
  

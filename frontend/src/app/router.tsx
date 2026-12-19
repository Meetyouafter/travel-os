import { createBrowserRouter } from "react-router-dom";

import TravelLoader from "../components/TravelLoader/TravelLoader";
import HomePage from "../pages/home/HomePage";
import UsersPage from "../pages/users/UsersPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/users",
    element: <UsersPage />,
  },
  {
    path: "/loader",
    element: <TravelLoader />,
  },
]);

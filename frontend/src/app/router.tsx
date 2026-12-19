import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/home/HomePage";
import Loader from "../pages/loader/Loader";
import NotFoundPage from "../pages/not-found/NotFoundPage";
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
    element: <Loader />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

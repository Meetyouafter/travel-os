import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/home/HomePage";
import Loader from "../pages/loader/Loader";
import NotFoundPage from "../pages/not-found/NotFoundPage";
import ServiceErrorPage from "../pages/service-error/ServiceErrorPage";
import UsersPage from "../pages/users/UsersPage";

export const router = createBrowserRouter([
  {
    errorElement: <ServiceErrorPage />,
    children: [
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
        path: "/500",
        element: <ServiceErrorPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

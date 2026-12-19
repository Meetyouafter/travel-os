import { createBrowserRouter } from "react-router-dom";

import HomePage from '@pages/home';
import Loader from '@pages/loader';
import NotFoundPage from '@pages/not-found';
import ServiceErrorPage from '@pages/service-error';
import UsersPage from '@pages/users';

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

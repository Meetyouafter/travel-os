import { createBrowserRouter } from 'react-router-dom';

import Loader from '@pages/loader';
import ServiceErrorPage from '@pages/service-error';
import { ROUTES } from '@shared/config';

import AppLayout from './layouts/AppLayout';
import AuthLayout from './layouts/AuthLayout';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    hydrateFallbackElement: <Loader />,
    errorElement: <ServiceErrorPage />,
    children: [
      {
        Component: AppLayout,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('@pages/home')).default }),
          },
          {
            path: ROUTES.PROFILE,
            lazy: async () => ({ Component: (await import('@pages/user')).default }),
          },
        ],
      },
      {
        Component: AuthLayout,
        children: [
          {
            path: ROUTES.SIGNIN,
            lazy: async () => ({ Component: (await import('@pages/login')).default }),
          },
          {
            path: ROUTES.SIGNUP,
            lazy: async () => ({ Component: (await import('@pages/register')).default }),
          },
        ],
      },
      {
        path: ROUTES.LOADER,
        lazy: async () => ({ Component: (await import('@pages/loader')).default }),
      },
      {
        path: ROUTES.SERVICE_ERROR,
        Component: ServiceErrorPage,
      },
      {
        path: ROUTES.NOT_FOUND,
        lazy: async () => ({ Component: (await import('@pages/not-found')).default }),
      },
    ],
  },
  {
    path: ROUTES.ADMIN,
    hydrateFallbackElement: <Loader />,
    errorElement: <ServiceErrorPage />,
    children: [
      {
        Component: AppLayout,
        children: [
          {
            path: ROUTES.ADMIN_USERS,
            lazy: async () => ({ Component: (await import('@pages/users')).default }),
          },
        ],
      },
      {
        path: ROUTES.NOT_FOUND,
        lazy: async () => ({ Component: (await import('@pages/not-found')).default }),
      },
    ],
  },
]);

import { createBrowserRouter } from 'react-router-dom';

import ServiceErrorPage from '@pages/service-error';
import { ROUTES } from '@shared/config';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    errorElement: <ServiceErrorPage />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('@pages/home')).default }),
      },
      {
        path: ROUTES.SIGNIN,
        lazy: async () => ({ Component: (await import('@pages/login')).default }),
      },
      {
        path: ROUTES.SIGNUP,
        lazy: async () => ({ Component: (await import('@pages/register')).default }),
      },
      {
        path: ROUTES.USER,
        lazy: async () => ({ Component: (await import('@pages/user')).default }),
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
    errorElement: <ServiceErrorPage />,
    children: [
      {
        path: ROUTES.ADMIN_USERS,
        lazy: async () => ({ Component: (await import('@pages/users')).default }),
      },
      {
        path: ROUTES.NOT_FOUND,
        lazy: async () => ({ Component: (await import('@pages/not-found')).default }),
      },
    ],
  },
]);

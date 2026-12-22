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
            path: ROUTES.TRIPS,
            lazy: async () => ({ Component: (await import('@pages/trips')).default }),
          },
          {
            path: ROUTES.ITINERARY,
            lazy: async () => ({ Component: (await import('@pages/itinerary')).default }),
          },
          {
            path: ROUTES.BUDGET,
            lazy: async () => ({ Component: (await import('@pages/budget')).default }),
          },
          {
            path: ROUTES.PREPARATION,
            lazy: async () => ({ Component: (await import('@pages/preparation')).default }),
          },
          {
            path: ROUTES.PACKING,
            lazy: async () => ({ Component: (await import('@pages/packing')).default }),
          },
          {
            path: ROUTES.BOOKINGS,
            lazy: async () => ({ Component: (await import('@pages/bookings')).default }),
          },
          {
            path: ROUTES.DOCUMENTS,
            lazy: async () => ({ Component: (await import('@pages/documents')).default }),
          },
          {
            path: ROUTES.ARCHIVE,
            lazy: async () => ({ Component: (await import('@pages/archive')).default }),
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
            path: ROUTES.LOGIN,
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
            lazy: async () => ({ Component: (await import('@pages/admin/users')).default }),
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

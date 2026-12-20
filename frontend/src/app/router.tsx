import { createBrowserRouter } from 'react-router-dom';

import ServiceErrorPage from '@pages/service-error';

export const router = createBrowserRouter([
  {
    errorElement: <ServiceErrorPage />,
    children: [
      {
        path: '/',
        lazy: async () => ({ Component: (await import('@pages/home')).default }),
      },
      {
        path: '/login',
        lazy: async () => ({ Component: (await import('@pages/login')).default }),
      },
      {
        path: '/register',
        lazy: async () => ({ Component: (await import('@pages/register')).default }),
      },
      {
        path: '/users',
        lazy: async () => ({ Component: (await import('@pages/users')).default }),
      },
      {
        path: '/loader',
        lazy: async () => ({ Component: (await import('@pages/loader')).default }),
      },
      {
        path: '/500',
        Component: ServiceErrorPage,
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('@pages/not-found')).default }),
      },
    ],
  },
]);

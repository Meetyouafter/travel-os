export const ROUTES = {
  HOME: '/',
  SIGNIN: '/signin',
  SIGNUP: '/signup',
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  USER: '/users/:id',
  LOADER: '/loader',
  SERVICE_ERROR: '/500',
  NOT_FOUND: '*',
} as const;

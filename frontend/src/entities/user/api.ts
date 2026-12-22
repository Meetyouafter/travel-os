import { baseApi } from '@shared/api/baseApi';

import type { User, UserListItem } from './model';
import { userSchema, usersSchema } from './model';

export const api = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<UserListItem[], void>({
      query: () => '/users',
      responseSchema: usersSchema,
    }),
    getUser: build.query<User, number>({
      query: (id) => `/users/${id}`,
      responseSchema: userSchema,
    }),
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = api;

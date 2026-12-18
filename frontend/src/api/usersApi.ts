import { baseApi } from './baseApi';
import type { User } from '../interfaces/user';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<User[], void>({
      query: () => '/users',
    }),
    getUser: build.query<User, void>({
      query: (id) => `/users/${id}`
    })
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = usersApi;
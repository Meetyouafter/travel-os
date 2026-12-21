import { baseApi } from '@shared/api/baseApi';

import type { User, UserDetailsResponse, UserListItem } from '../model';
import { userDetailsResponseSchema, userSchema, usersSchema } from '../model';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<UserListItem[], void>({
      query: () => '/users',
      responseSchema: usersSchema,
    }),
    getUser: build.query<User, number>({
      query: (id) => `/users/${id}`,
      rawResponseSchema: userDetailsResponseSchema,
      transformResponse: (response: UserDetailsResponse): User => ({
        id: response.ID,
        login: response.Login,
        email: response.Email,
        avatar: response.Avatar,
        first_name: response.FirstName,
        last_name: response.LastName,
        is_active: response.IsActive,
        bio: response.Bio,
        created_at: response.CreatedAt,
        updated_at: response.UpdatedAt,
        language: response.Language,
      }),
      responseSchema: userSchema,
    }),
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = usersApi;

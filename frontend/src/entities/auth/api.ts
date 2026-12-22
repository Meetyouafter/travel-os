import { baseApi } from '@shared/api/baseApi';

import { type AuthResponse,authResponseSchema } from './model';

export const api = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthResponse, void>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: body,
      }),
      responseSchema: authResponseSchema,
    }),
  }),
});

export const { useLoginMutation } = api;
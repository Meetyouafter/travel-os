import { baseApi } from '@shared/api/baseApi';

import {
  type AuthResponse,
  authResponseSchema,
  type LoginRequest,
  type SignupRequest,
} from './model';

export const api = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: body,
      }),
      responseSchema: authResponseSchema,
    }),
    signup: build.mutation<AuthResponse, SignupRequest>({
      query: (body) => ({
        url: '/auth/signup',
        method: 'POST',
        body: body,
      }),
      responseSchema: authResponseSchema,
    }),
  }),
});

export const { useLoginMutation, useSignupMutation } = api;

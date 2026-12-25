import { z } from 'zod';

import { AUTH_RESTRICTIONS, SUPPORTED_LANGUAGES } from '@shared/config';

export const loginRequestSchema = z.object({
  login: z.string()
    .min(AUTH_RESTRICTIONS.login.minLength)
    .max(AUTH_RESTRICTIONS.login.maxLength),
  password: z.string()
    .min(AUTH_RESTRICTIONS.password.minLength)
    .max(AUTH_RESTRICTIONS.password.maxLength),
});

export const signupRequestSchema = z.object({
  email: z.email(),
  login: z.string()
    .min(AUTH_RESTRICTIONS.login.minLength)
    .max(AUTH_RESTRICTIONS.login.maxLength),
  password: z.string()
    .min(AUTH_RESTRICTIONS.password.minLength)
    .max(AUTH_RESTRICTIONS.password.maxLength),
  language: z.enum(SUPPORTED_LANGUAGES),
});

export const authResponseSchema = z.object({
  token: z.string(),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type SignupRequest = z.infer<typeof signupRequestSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

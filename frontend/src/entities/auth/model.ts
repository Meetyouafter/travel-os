import { z } from 'zod';

import { AUTH_RESTRICTIONS } from '@shared/config';

export const loginRequestSchema = z.object({
  login: z.string()
    .min(AUTH_RESTRICTIONS.login.minLength)
    .max(AUTH_RESTRICTIONS.login.maxLength),
  password: z.string()
    .min(AUTH_RESTRICTIONS.password.minLength)
    .max(AUTH_RESTRICTIONS.password.maxLength),
});

export const authResponseSchema = z.object({
  token: z.string(),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

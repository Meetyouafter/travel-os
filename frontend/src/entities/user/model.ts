import { z } from 'zod';

export const userListItemSchema = z.object({
  id: z.int().positive(),
  login: z.string(),
  email: z.string().nullable(),
  avatar: z.string().nullable(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  is_active: z.boolean(),
});

export const usersSchema = z.array(userListItemSchema);

export const userSchema = userListItemSchema.extend({
  bio: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  language: z.string(),
});

// GetByID currently serializes the Go model directly, unlike the list DTO.
export interface UserDetailsResponse {
  ID: number;
  Login: string;
  Email: string | null;
  Avatar: string | null;
  FirstName: string | null;
  LastName: string | null;
  IsActive: boolean;
  Bio: string | null;
  CreatedAt: string;
  UpdatedAt: string;
  Language: string;
}

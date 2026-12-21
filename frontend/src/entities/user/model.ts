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
export const userDetailsResponseSchema = z.object({
  ID: userListItemSchema.shape.id,
  Login: userListItemSchema.shape.login,
  Email: userListItemSchema.shape.email,
  Avatar: userListItemSchema.shape.avatar,
  FirstName: userListItemSchema.shape.first_name,
  LastName: userListItemSchema.shape.last_name,
  IsActive: userListItemSchema.shape.is_active,
  Bio: userSchema.shape.bio,
  CreatedAt: userSchema.shape.created_at,
  UpdatedAt: userSchema.shape.updated_at,
  Language: userSchema.shape.language,
});

export type UserListItem = z.infer<typeof userListItemSchema>;
export type User = z.infer<typeof userSchema>;
export type UserDetailsResponse = z.infer<typeof userDetailsResponseSchema>;

export interface UserListItem {
  id: number;
  login: string;
  email: string | null;
  avatar: string | null;
  first_name: string | null;
  last_name: string | null;
  is_active: boolean;
}

export interface User extends UserListItem {
  bio: string | null;
  created_at: string;
  updated_at: string;
  language: string;
}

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

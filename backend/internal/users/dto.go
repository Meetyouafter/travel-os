package users

import (
	"backend/internal/shared"
	"time"
)

type UserResponse struct {
	ID        int64            `json:"id"`
	Login     string           `json:"login"`
	Email     *string          `json:"email"`
	Avatar    *string          `json:"avatar"`
	FirstName *string          `json:"first_name"`
	LastName  *string          `json:"last_name"`
	Bio       *string          `json:"bio"`
	IsActive  bool             `json:"is_active"`
	CreatedAt *time.Time       `json:"created_at"`
	UpdatedAt *time.Time       `json:"updated_at"`
	Language  *shared.Language `json:"language"`
}

type UserListItemResponse struct {
	ID        int64   `json:"id"`
	Login     string  `json:"login"`
	Email     *string `json:"email"`
	Avatar    *string `json:"avatar"`
	FirstName *string `json:"first_name"`
	LastName  *string `json:"last_name"`
	IsActive  bool    `json:"is_active"`
}

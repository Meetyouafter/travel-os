package users

import (
	"backend/internal/shared"
	"time"
)

type User struct {
	ID              int64
	Login           string
	Email           *string
	EmailVerifiedAt *string
	Avatar          *string
	FirstName       *string
	LastName        *string
	Bio             *string
	IsActive        bool
	CreatedAt       time.Time
	UpdatedAt       time.Time
	Language        shared.Language
	Role            shared.Role
}

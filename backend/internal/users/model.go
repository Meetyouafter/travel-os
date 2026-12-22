package users

import "time"

type Role string

const (
	RoleUser  Role = "user"
	RoleAdmin Role = "admin"
)

type Language string

const (
	LanguageRu Language = "ru"
	LanguageEn Language = "en"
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
	Language        Language
	Role            Role
}

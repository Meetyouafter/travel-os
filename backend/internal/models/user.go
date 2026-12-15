package models

import "time"

type Role string
const (
	RoleUser Role = "user"
	RoleAdmin Role = "admin"
)

type Language string
const (
	LanguageRu Language = "ru"
	LanguageEn Language = "en"
)

type User struct {
	ID int64
	Login string
	PasswordHash string
	Email *string
	EmailVerifiedAt *time.Time
	Avatar *string
	FirstName *string
	LastName *string
	Bio *string
	IsActive bool
	CreatedAt time.Time
	UpdatedAt time.Time
	Language Language
	Role Role
}
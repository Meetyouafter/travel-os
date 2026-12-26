package auth

import "backend/internal/shared"

type UserCredentials struct {
	ID           string
	PasswordHash string
	Role         shared.Role
	IsActive     bool
}

type CreateUserParams struct {
	Email        string
	PasswordHash string
	Language     shared.Language
}

type LoginInput struct {
	Email    string
	Password string
}

type AuthTokens struct {
	AccessToken  string
	RefreshToken string
}

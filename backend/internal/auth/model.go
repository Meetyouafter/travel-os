package auth

import "backend/internal/shared"

type UserCredentials struct {
	ID           string
	PasswordHash string
	Role         shared.Role
}

type LoginUserData struct {
	Login    string
	Password string
}

type SignupUserData struct {
	Email        string
	Login        string
	PasswordHash string
	Language     shared.Language
}

type AccessToken struct {
	AccessToken string
}

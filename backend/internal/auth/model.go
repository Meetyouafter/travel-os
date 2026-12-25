package auth

import "backend/internal/shared"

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

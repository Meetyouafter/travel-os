package auth

import (
	"backend/internal/users"
)

type LoginUserData struct {
	Login    string
	Password string
}

type SignupUserData struct {
	Email        string
	Login        string
	PasswordHash string
	Language     users.Language
}

type AccessToken struct {
	AccessToken string
}

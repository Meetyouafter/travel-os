package auth

import (
	"backend/internal/users"
)

type LoginRequest struct {
	Login string `json:"login"`
	Password string `json:"password"`
}

type SignupRequest struct {
	Login string `json:"login"`
	Password string `json:"password"`
	Language *users.Language `json:"language"`
}
type AuthResponse struct {
	AccessToken string `json:"access_token"`
}

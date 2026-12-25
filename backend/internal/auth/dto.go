package auth

import "backend/internal/shared"

type LoginRequest struct {
	Login    string `json:"login" validate:"required,min=5,max=50"`
	Password string `json:"password" validate:"required,min=8,max=128"`
}

type SignupRequest struct {
	Email    string          `json:"email" validate:"required,email"`
	Login    string          `json:"login" validate:"required,min=5,max=50"`
	Password string          `json:"password" validate:"required,min=8,max=128"`
	Language shared.Language `json:"language" validate:"required,lang"`
}

type AuthResponse struct {
	AccessToken string `json:"access_token"`
}

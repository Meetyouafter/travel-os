package auth

import (
	"backend/internal/shared"
	"errors"
	"strings"
)

type LoginRequest struct {
	Login    string `json:"login"`
	Password string `json:"password"`
}

type SignupRequest struct {
	Email    string           `json:"email"`
	Login    string           `json:"login"`
	Password string           `json:"password"`
	Language *shared.Language `json:"language"`
}

func (r SignupRequest) Validate() error {
	if strings.TrimSpace(r.Email) == "" || strings.TrimSpace(r.Login) == "" {
		return errors.New("email и login обязательны")
	}
	if len(r.Password) < 8 {
		return errors.New("пароль должен быть не короче 8 символов")
	}
	if r.Language != nil && !r.Language.IsValid() {
		return errors.New("неподдерживаемый язык")
	}
	return nil
}

type AuthResponse struct {
	AccessToken string `json:"access_token"`
}

package auth

import (
	"backend/internal/users"
	"context"
)

type Repository interface {
	PasswordHashByLogin(ctx context.Context, login string) (string, error)
	CheckIsEmailExists(ctx context.Context, email string) (bool, error)
	CheckIsLoginExist(ctx context.Context, login string) (bool, error)
	CreateUser(ctx context.Context, email, login, password_hash string, language users.Language) error
}

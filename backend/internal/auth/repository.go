package auth

import "context"

type Repository interface {
	PasswordHashByLogin(ctx context.Context, login string) (string, error)
}

package auth

import "context"

type Repository interface {
	PasswordHashByLogin(ctx context.Context, login string) (UserCredentials, error)
	CheckIsEmailExists(ctx context.Context, email string) (bool, error)
	CheckIsLoginExist(ctx context.Context, login string) (bool, error)
	CreateUser(ctx context.Context, user SignupUserData) (UserCredentials, error)
}

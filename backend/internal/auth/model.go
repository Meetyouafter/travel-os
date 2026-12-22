package auth

import (
	"backend/internal/users"
)

type Login struct {
	Login string
	Password string
}

type Signup struct {
	Login string
	Password string
	Language users.Language
}

type Auth struct {
	AccessToken string
}

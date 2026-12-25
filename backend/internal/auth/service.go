package auth

import (
	"context"
	"errors"
)

var ErrLoginUnavailable = errors.New("login is not implemented")

type Service struct {
	repo Repository
}

func NewService(repo Repository) *Service {
	return &Service{
		repo: repo,
	}
}

func (s *Service) Login(
	ctx context.Context,
	login string,
	password string,
) (AccessToken, error) {
	return AccessToken{}, ErrLoginUnavailable
}

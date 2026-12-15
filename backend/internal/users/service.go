package users

import "context"

type Service struct {
	repo Repository
}

func NewService(repo Repository) *Service {
	return  &Service{
		repo: repo,
	}
}

func (s *Service) GetAll(
	ctx context.Context,
) ([]User, error) {
	return s.repo.GetAll(ctx)
}

func (s *Service) GetByID(
	ctx context.Context,
	id int64,
) (User, error) {
	return s.repo.GetByID(ctx, id)
}
package auth

import (
	"backend/internal/shared"
	"context"
	"database/sql"
)

type PostgresRepository struct {
	db *sql.DB
}

func NewPostgresRepository(db *sql.DB) *PostgresRepository {
	return &PostgresRepository{
		db: db,
	}
}

func (r *PostgresRepository) CheckIsEmailExists(ctx context.Context, email string) (bool, error) {
	query := `
		SELECT EXISTS(
			SELECT 1
			FROM users
			WHERE LOWER(TRIM(email)) = LOWER(TRIM($1))
		)
	`

	var exists bool
	err := r.db.QueryRowContext(ctx, query, email).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func (r *PostgresRepository) CheckIsLoginExist(ctx context.Context, login string) (bool, error) {
	query := `
		SELECT EXISTS(
			SELECT 1
			FROM users
			WHERE LOWER(TRIM(login)) = LOWER(TRIM($1))
		)
	`

	var exists bool
	err := r.db.QueryRowContext(ctx, query, login).Scan(&exists)
	if err != nil {
		return false, err
	}

	return exists, nil
}

func (r *PostgresRepository) CreateUser(ctx context.Context, email, login, password_hash string, language shared.Language) error {
	query := `
		INSERT INTO users (email, login, password_hash, language)
		VALUES ($1, $2, $3, $4)
	`

	_, error := r.db.ExecContext(ctx, query, email, login, password_hash, language)
	return error
}

func (r *PostgresRepository) PasswordHashByLogin(ctx context.Context, login string) (string, error) {
	query := `
		SELECT password_hash
		FROM users
		WHERE LOWER(TRIM(login)) = LOWER(TRIM($1)) AND is_active = true
	`

	row := r.db.QueryRowContext(ctx, query, login)
	var hash string
	if err := row.Scan(&hash); err != nil {
		return "", err
	}
	return hash, nil
}

package auth

import (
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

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

func (r *PostgresRepository) CreateUser(ctx context.Context, data SignupUserData) (UserCredentials, error) {
	query := `
		INSERT INTO users (email, login, password_hash, language)
		VALUES ($1, $2, $3, $4)
		RETURNING id, role
	`

	var creds UserCredentials
	creds.PasswordHash = data.PasswordHash
	err := r.db.QueryRowContext(ctx, query, data.Email, data.Login, data.PasswordHash, data.Language).Scan(&creds.ID, &creds.Role)

	return creds, err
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

func (r *PostgresRepository) PasswordHashByLogin(ctx context.Context, login string) (UserCredentials, error) {
	query := `
		SELECT password_hash
		FROM users
		WHERE LOWER(TRIM(login)) = LOWER(TRIM($1)) AND is_active = true
		RETURNING id, role
	`

	var creds UserCredentials
	err := r.db.QueryRowContext(ctx, query, login).Scan(&creds.ID, &creds.PasswordHash, &creds.Role)

	return creds, err
}

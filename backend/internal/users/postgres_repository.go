package users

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

func (r *PostgresRepository) GetAll(
	ctx context.Context,
) ([]User, error) {
	query := `
		SELECT
			id,
			login,
			email,
			avatar,
			first_name,
			last_name,
			bio,
			is_active,
			created_at,
			updated_at,
			language
		FROM users
		ORDER BY id
	`

	rows, err := r.db.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	users := make([]User, 0)

	for rows.Next() {
		var user User

		err := rows.Scan(
			&user.ID,
			&user.Login,
			&user.Email,
			&user.Avatar,
			&user.FirstName,
			&user.LastName,
			&user.Bio,
			&user.IsActive,
			&user.CreatedAt,
			&user.UpdatedAt,
			&user.Language,
		)
		if err != nil {
			return nil, err
		}

		users = append(users, user)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return users, nil
}

func (r *PostgresRepository) GetByID(
	ctx context.Context,
	id int64,
) (User, error) {
	query := `
		SELECT
			id,
			login,
			email,
			email_verified_at,
			avatar,
			first_name,
			last_name,
			bio,
			is_active,
			created_at,
			updated_at,
			language,
			role
		FROM users
		WHERE id = $1
	`

	row := r.db.QueryRowContext(ctx, query, id)

	var user User

	err := row.Scan(
		&user.ID,
		&user.Login,
		&user.Email,
		&user.EmailVerifiedAt,
		&user.Avatar,
		&user.FirstName,
		&user.LastName,
		&user.Bio,
		&user.IsActive,
		&user.CreatedAt,
		&user.UpdatedAt,
		&user.Language,
		&user.Role,
	)

	if err != nil {
		return User{}, err
	}

	return user, nil
}

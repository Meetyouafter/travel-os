CREATE TABLE users(
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	login VARCHAR(50) NOT NULL CHECK (LENGTH(TRIM(login)) >= 5),
	password_hash TEXT NOT NULL,
	email VARCHAR(254) CHECK (
        email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    ),
	email_verified_at TIMESTAMPTZ,

	CONSTRAINT users_email_verified_check
    CHECK (email IS NOT NULL OR email_verified_at IS NULL),

	avatar TEXT,
	first_name VARCHAR(100) CHECK (LENGTH(TRIM(first_name)) >= 2),
	last_name VARCHAR(100) CHECK (LENGTH(TRIM(last_name)) >= 2),
	bio VARCHAR(500),
	is_active BOOLEAN NOT NULL DEFAULT true,
	created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
	updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
	language VARCHAR(10) NOT NULL DEFAULT 'ru' CHECK (language IN ('ru', 'en')),
	role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin'))
);

CREATE UNIQUE INDEX users_login_lower_idx
ON users (LOWER(TRIM(login)));

CREATE UNIQUE INDEX users_email_lower_idx
ON users (LOWER(TRIM(email)));

CREATE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();
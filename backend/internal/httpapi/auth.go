package httpapi

import (
	"backend/internal/shared"
	"errors"
	"fmt"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

func keyFunc(secret []byte) jwt.Keyfunc {
	return func(_ *jwt.Token) (interface{}, error) {
		return secret, nil
	}
}

var ErrInvalidToken = errors.New("invalid token")

func verifyAccessToken(accessToken string) (shared.Claims, error) {
	issuer := os.Getenv("JWT_ISSUER")
	if issuer == "" {
		return shared.Claims{}, errors.New("переменная окружения JWT_ISSUER не задана")
	}

	secret := []byte(os.Getenv("JWT_SECRET"))
	if len(secret) == 0 {
		return shared.Claims{}, errors.New("переменная окружения JWT_SECRET не задана")
	}

	var claims shared.Claims
	token, err := jwt.ParseWithClaims(
		accessToken,
		&claims,
		keyFunc(secret),
		jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Name}),
		jwt.WithIssuer(issuer),
		jwt.WithExpirationRequired(),
	)
	if err != nil {
		return shared.Claims{}, fmt.Errorf("parse token failed: %w", err)
	}

	if !token.Valid || claims.UserID == 0 || !claims.Role.IsValid() {
		return shared.Claims{}, ErrInvalidToken
	}

	return claims, nil
}

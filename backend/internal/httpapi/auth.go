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

	token, err := jwt.Parse(accessToken,
		keyFunc(),
		jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Name}),
		jwt.WithIssuer(issuer),
		jwt.WithExpirationRequired(),
	)
	if err != nil {
		return shared.Claims{}, fmt.Errorf("parse token failed: %w", err)
	}

	if !token.Valid {
		return shared.Claims{}, ErrInvalidToken
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return shared.Claims{}, ErrInvalidToken
	}

	userId, _ := claims["userId"].(int64)
	userRole, _ := claims["role"].(shared.Role)

	return shared.Claims{
		Role:   userRole,
		UserID: userId,
	}, nil
}

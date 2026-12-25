package shared

import "github.com/golang-jwt/jwt/v5"

type Claims struct {
	UserID int64 `json:"uid"`
	Role   Role  `json:"role"`
	jwt.RegisteredClaims
}

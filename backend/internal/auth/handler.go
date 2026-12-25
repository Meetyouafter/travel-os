package auth

import (
	"backend/internal/httpapi"
	"backend/internal/shared"

	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"time"

	"github.com/alexedwards/argon2id"
	"github.com/golang-jwt/jwt/v5"
)

type FieldError struct {
	Field  Field               `json:"field"`
	Reason httpapi.ErrorReason `json:"reason"`
}

type Handler struct {
	service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{
		service: service,
	}
}

type Field string

const (
	loginField    Field = "login"
	emailField    Field = "email"
	passwordField Field = "password"
)

const JWTTimeToLive = 15 * time.Minute

const maxAuthRequestBodyBytes int64 = 1 << 20
const minLoginLength = 5
const maxLoginLength = 50
const minPasswordLength = 8
const maxPasswordLength = 128

var owaspParams = &argon2id.Params{
	Memory:      19 * 1024,
	Iterations:  2,
	Parallelism: 1,
	SaltLength:  16,
	KeyLength:   32,
}

func createPasswordHash(password string) (string, error) {
	pepper := []byte(os.Getenv("PASSWORD_PEPPER"))
	if len(pepper) == 0 {
		return "", errors.New("переменная окружения PASSWORD_PEPPER не задана")
	}

	mac := hmac.New(sha256.New, []byte(pepper))
	mac.Write([]byte(password))

	pepperedPassword := hex.EncodeToString(mac.Sum(nil))
	hash, err := argon2id.CreateHash(pepperedPassword, owaspParams)

	if err != nil {
		return "", err
	}

	return hash, nil
}

func loadJWTSecret() ([]byte, error) {
	raw := os.Getenv("JWT_SECRET")
	if raw == "" {
		return nil, errors.New("переменная окружения JWT_SECRET не задана")
	}

	secret, err := base64.StdEncoding.DecodeString(raw)
	if err != nil {
		return nil, errors.New("некорректный формат JWT_SECRET (ожидается base64)")
	}

	if len(secret) < 32 {
		return nil, errors.New("JWT_SECRET слишком короткий: требуется минимум 32 байта")
	}

	return secret, nil
}

func generateJWT(userID int64, role shared.Role) (string, error) {
	secret, error := loadJWTSecret()
	if error != nil {
		return "", error
	}

	issuer := os.Getenv("JWT_ISSUER")
	if issuer == "" {
		return "", errors.New("переменная окружения JWT_ISSUER не задана")
	}

	now := time.Now()
	claims := shared.Claims{
		UserID: userID,
		Role:   role,
		RegisteredClaims: jwt.RegisteredClaims{
			Subject:   string(userID),
			Issuer:    issuer,
			IssuedAt:  jwt.NewNumericDate(now),
			ExpiresAt: jwt.NewNumericDate(now.Add(JWTTimeToLive)),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(secret)
}

func (h *Handler) Signup(w http.ResponseWriter, r *http.Request) {
	var request SignupRequest
	if !httpapi.DecodeJSONRequest(w, r, &request, maxAuthRequestBodyBytes) {
		return
	}

	var fieldErrors []FieldError

	if len(request.Login) > maxLoginLength || len(request.Login) < minLoginLength {
		fieldErrors = append(fieldErrors, FieldError{Field: loginField, Reason: httpapi.ErrorReasonIncorrectLength})
	}

	if len(request.Password) > maxPasswordLength || len(request.Password) < minPasswordLength {
		fieldErrors = append(fieldErrors, FieldError{Field: passwordField, Reason: httpapi.ErrorReasonIncorrectLength})
	}

	if len(fieldErrors) > 0 {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeValidationFailed, fieldErrors)
		return
	}

	var emailExist, emailExistError = h.service.repo.CheckIsEmailExists(r.Context(), request.Email)
	if emailExistError != nil {
		httpapi.WriteError(w, r, http.StatusInternalServerError, httpapi.ErrorCodeServiceUnavailable, emailExistError)
		return
	}
	var loginExist, loginExistError = h.service.repo.CheckIsLoginExist(r.Context(), request.Login)
	if loginExistError != nil {
		httpapi.WriteError(w, r, http.StatusInternalServerError, httpapi.ErrorCodeServiceUnavailable, loginExistError)
		return
	}

	if emailExist == true {
		fieldErrors = append(fieldErrors, FieldError{Field: emailField, Reason: httpapi.ErrorReasonAlreadyTaken})
	}

	if loginExist == true {
		fieldErrors = append(fieldErrors, FieldError{Field: loginField, Reason: httpapi.ErrorReasonAlreadyTaken})
	}

	if len(fieldErrors) > 0 {
		httpapi.WriteError(w, r, http.StatusConflict, httpapi.ErrorCodeValidationFailed, fieldErrors)
		return
	}

	language := shared.LanguageRu
	if request.Language != nil {
		language = *request.Language
	}

	passwordHash, passwordHashError := createPasswordHash(request.Password)
	if passwordHashError != nil {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeInternal, passwordHashError)
		return
	}

	createUserError := h.service.repo.CreateUser(r.Context(), request.Email, request.Login, passwordHash, language)
	if createUserError != nil {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeInternal, createUserError)
		return
	}

	jwtToken, error := generateJWT(1, "w")
	if error != nil {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeInternal, error)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)

	if err := json.NewEncoder(w).Encode(AuthResponse{AccessToken: jwtToken}); err != nil {
		return
	}
}

func (h *Handler) Login(w http.ResponseWriter, r *http.Request) {
	var request LoginRequest
	if !httpapi.DecodeJSONRequest(w, r, &request, maxAuthRequestBodyBytes) {
		return
	}

	if request.Login == "" || request.Password == "" {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeInternal, nil)
		return
	}

	_, err := h.service.Login(r.Context(), request.Login, request.Password)
	if err != nil {
		httpapi.WriteError(w, r, http.StatusServiceUnavailable, httpapi.ErrorCodeServiceUnavailable, nil)
		return
	}
}

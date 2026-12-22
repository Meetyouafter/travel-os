package auth

import (
	"backend/internal/httpapi"
	"net/http"
)

const maxAuthRequestBodyBytes int64 = 1 << 20

type Handler struct {
	service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{
		service: service,
	}
}

func (h *Handler) Login(w http.ResponseWriter, r *http.Request) {
	var request LoginRequest
	if !httpapi.DecodeJSONRequest(w, r, &request, maxAuthRequestBodyBytes) {
		return
	}

	if request.Login == "" || request.Password == "" {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ValidationFailed, nil)
		return
	}

	_, err := h.service.Login(r.Context(), request.Login, request.Password)
	if err != nil {
		httpapi.WriteError(w, r, http.StatusServiceUnavailable, httpapi.LoginUnavailable, nil)
		return
	}
}

func (h *Handler) Signup(w http.ResponseWriter, r *http.Request) {
	var request SignupRequest
	if !httpapi.DecodeJSONRequest(w, r, &request, maxAuthRequestBodyBytes) {
		return
	}

	if len(request.Login) > 50 || len(request.Login) < 5 {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ValidationFailed, nil)
		return
	}

	if len(request.Password) > 128 || len(request.Password) < 8 {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ValidationFailed, nil)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
}

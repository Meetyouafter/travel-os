package users

import (
	"backend/internal/httpapi"
	"database/sql"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
)

type Handler struct {
	service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{
		service: service,
	}
}

func (h *Handler) GetAll(w http.ResponseWriter, r *http.Request) {
	users, err := h.service.GetAll(r.Context())
	if err != nil {
		httpapi.WriteError(w, r, http.StatusInternalServerError, httpapi.ErrorCodeInternal, nil)
		return
	}

	response := make([]UserListItemResponse, 0, len(users))

	for _, user := range users {
		response = append(response, UserListItemResponse{
			ID:        user.ID,
			Login:     user.Login,
			Email:     user.Email,
			Avatar:    user.Avatar,
			FirstName: user.FirstName,
			LastName:  user.LastName,
			IsActive:  user.IsActive,
		})
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)

	if err := json.NewEncoder(w).Encode(response); err != nil {
		return
	}
}

func (h *Handler) GetByID(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	userId, err := strconv.ParseInt(id, 10, 64)
	if err != nil || userId <= 0 {
		httpapi.WriteError(w, r, http.StatusBadRequest, httpapi.ErrorCodeInvalidRequestBody, nil)
		return
	}

	user, err := h.service.GetByID(r.Context(), userId)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			httpapi.WriteError(w, r, http.StatusNotFound, httpapi.ErrorCodeNotFound, nil)
		} else {
			httpapi.WriteError(w, r, http.StatusInternalServerError, httpapi.ErrorCodeInternal, nil)
		}
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)

	if err := json.NewEncoder(w).Encode(user); err != nil {
		return
	}
}

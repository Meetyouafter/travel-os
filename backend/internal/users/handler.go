package users

import (
	"encoding/json"
	"net/http"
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
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	response := make([]UserListItemResponse, 0, len(users))

	for _, user := range users {
		response = append(response, UserListItemResponse{
			ID: user.ID,
			Login: user.Login,
			Email: user.Email,
			Avatar: user.Avatar,
			FirstName: user.FirstName,
			LastName: user.LastName,
			IsActive: user.IsActive,
		})
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)

	if err := json.NewEncoder(w).Encode(response); err != nil {
		return
	}
}
package httpapi

import (
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"
)

func WriteError(w http.ResponseWriter, r *http.Request, status int, code ErrorCode, details ...any) {
	var errDetails any
	switch len(details) {
	case 0:
		errDetails = nil
	case 1:
		errDetails = details[0]
	default:
		errDetails = details
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)

	response := ErrorResponse{Error: APIError{Code: code, Details: errDetails}}
	if err := json.NewEncoder(w).Encode(response); err != nil {
		slog.ErrorContext(r.Context(), "write JSON error response", "error", err)
	}
}

func DecodeJSONRequest(w http.ResponseWriter, r *http.Request, dst any, limit int64) bool {
	r.Body = http.MaxBytesReader(w, r.Body, limit)
	decoder := json.NewDecoder(r.Body)

	err := decoder.Decode(dst)
	if err == nil {
		var extra any
		err = decoder.Decode(&extra)
		if errors.Is(err, io.EOF) {
			return true
		}
	}

	status := http.StatusBadRequest
	code := ErrorCodeInvalidRequestBody
	var maxBytesError *http.MaxBytesError
	if errors.As(err, &maxBytesError) {
		status = http.StatusRequestEntityTooLarge
		code = ErrorCodePayloadTooLarge
	}

	WriteError(w, r, status, code, nil)

	return false
}

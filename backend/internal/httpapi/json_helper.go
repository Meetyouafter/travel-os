package httpapi

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
)

func WriteJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)

	if data != nil {
		_ = json.NewEncoder(w).Encode(data)
	}
}

func DecodeJSON(w http.ResponseWriter, r *http.Request, dst any, limit int64) bool {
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

	code := ErrorCodeInvalidRequestBody
	message := "Invalid JSON request body"

	var maxBytesError *http.MaxBytesError
	if errors.As(err, &maxBytesError) {
		code = ErrorCodePayloadTooLarge
		message = "Request body is too large"
	}

	WriteError(w, code, message)

	return false
}

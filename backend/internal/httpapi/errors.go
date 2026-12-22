package httpapi

type ErrorCode string

const (
	InvalidRequestBody  ErrorCode = "invalid_request_body"
	RequestBodyTooLarge ErrorCode = "request_body_too_large"
	ValidationFailed    ErrorCode = "validation_failed"
	InvalidUserID       ErrorCode = "invalid_user_id"
	UserNotFound        ErrorCode = "user_not_found"
	LoginUnavailable    ErrorCode = "login_unavailable"
	InternalError       ErrorCode = "internal_error"
)

type APIError struct {
	Code    ErrorCode `json:"code"`
	Details any       `json:"details,omitempty"`
}

type ErrorResponse struct {
	Error APIError `json:"error"`
}

package httpapi

import "net/http"

type APIError struct {
	Code    ErrorCode `json:"code"`
	Message string    `json:"message"`
	Details any       `json:"details,omitempty"`
}

type FieldErrorDetail struct {
	Field   string      `json:"field"`
	Reason  ErrorReason `json:"reason"`
	Message string      `json:"message,omitempty"`
}

type ErrorResponse struct {
	Error APIError `json:"error"`
}

type ErrorCode string

const (
	ErrorCodeUnauthorized         ErrorCode = "UNAUTHORIZED"
	ErrorCodeForbidden            ErrorCode = "FORBIDDEN"
	ErrorCodeNotFound             ErrorCode = "NOT_FOUND"
	ErrorCodeConflict             ErrorCode = "CONFLICT"
	ErrorCodeTooManyRequests      ErrorCode = "TOO_MANY_REQUESTS"
	ErrorCodePayloadTooLarge      ErrorCode = "PAYLOAD_TOO_LARGE"
	ErrorCodeUnsupportedMediaType ErrorCode = "UNSUPPORTED_MEDIA_TYPE"
	ErrorCodeInvalidRequestBody   ErrorCode = "INVALID_REQUEST_BODY"
	ErrorCodeValidationFailed     ErrorCode = "VALIDATION_FAILED"
	ErrorCodeInternal             ErrorCode = "INTERNAL_ERROR"
	ErrorCodeBadGateway           ErrorCode = "BAD_GATEWAY"
	ErrorCodeGatewayTimeout       ErrorCode = "GATEWAY_TIMEOUT"
	ErrorCodeServiceUnavailable   ErrorCode = "SERVICE_UNAVAILABLE"
)

type ErrorReason string

const (
	ErrorReasonIncorrectLength ErrorReason = "INCORRECT_LENGTH"
	ErrorReasonAlreadyTaken    ErrorReason = "ALREADY_TAKEN"
	ErrorReasonRequired        ErrorReason = "REQUIRED"
	ErrorReasonInvalidFormat   ErrorReason = "INVALID_FORMAT"
	ErrorReasonUnsupported     ErrorReason = "UNSUPPORTED_VALUE"
)

func (e ErrorCode) HTTPStatus() int {
	switch e {
	case ErrorCodeInvalidRequestBody, ErrorCodeValidationFailed:
		return http.StatusBadRequest // 400
	case ErrorCodeUnauthorized:
		return http.StatusUnauthorized // 401
	case ErrorCodeForbidden:
		return http.StatusForbidden // 403
	case ErrorCodeNotFound:
		return http.StatusNotFound // 404
	case ErrorCodeConflict:
		return http.StatusConflict // 409
	case ErrorCodePayloadTooLarge:
		return http.StatusRequestEntityTooLarge // 413
	case ErrorCodeUnsupportedMediaType:
		return http.StatusUnsupportedMediaType // 415
	case ErrorCodeTooManyRequests:
		return http.StatusTooManyRequests // 429
	case ErrorCodeBadGateway:
		return http.StatusBadGateway // 502
	case ErrorCodeServiceUnavailable:
		return http.StatusServiceUnavailable // 503
	case ErrorCodeGatewayTimeout:
		return http.StatusGatewayTimeout // 504
	default:
		return http.StatusInternalServerError // 500
	}
}

func WriteError(w http.ResponseWriter, code ErrorCode, message string, details ...any) {
	WriteJSON(w, code.HTTPStatus(), ErrorResponse{
		Error: APIError{
			Code:    code,
			Message: message,
			Details: details,
		},
	})
}

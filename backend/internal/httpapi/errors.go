package httpapi

// ErrorCode identifies a stable, client-facing API error.
//
// HTTP status codes describe the protocol-level result. Error codes describe
// the application-level reason and can be used by clients to select behavior
// or a localized message.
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
)

type APIError struct {
	Code    ErrorCode `json:"code"`
	Details any       `json:"details,omitempty"`
}

type ErrorResponse struct {
	Error APIError `json:"error"`
}

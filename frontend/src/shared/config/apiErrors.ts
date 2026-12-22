export const INVALID_REQUEST_BODY = 'invalid_request_body';
export const REQUEST_BODY_TOO_LARGE = 'request_body_too_large';
export const VALIDATION_FAILED = 'validation_failed';
export const INVALID_USER_ID = 'invalid_user_id';
export const USER_NOT_FOUND = 'user_not_found';
export const LOGIN_UNAVAILABLE = 'login_unavailable';
export const INTERNAL_ERROR = 'internal_error';

export type ApiErrorCode =
  typeof INVALID_REQUEST_BODY |
  typeof REQUEST_BODY_TOO_LARGE |
  typeof VALIDATION_FAILED |
  typeof INVALID_USER_ID |
  typeof USER_NOT_FOUND |
  typeof LOGIN_UNAVAILABLE |
  typeof INTERNAL_ERROR;

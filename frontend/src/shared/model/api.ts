import type { ApiErrorCode } from '@shared/config';

export interface ErrorResponse {
  error: {
    code: ApiErrorCode;
    details?: unknown;
  };
}

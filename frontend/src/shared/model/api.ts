import type { ErrorCode } from '@shared/config';

export interface ErrorResponse {
  error: {
    code: ErrorCode;
    details?: unknown;
  };
}

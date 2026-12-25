import type { ErrorCode } from '@shared/config';

export interface APIError<TDetails = unknown> {
  code: ErrorCode;
  details?: TDetails;
}
  
export interface ErrorResponse<TDetails = unknown> {
  status: number;
  error: APIError<TDetails>;
}
  

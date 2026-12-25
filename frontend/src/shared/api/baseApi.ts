import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { ParseKeys } from 'i18next';

import { ERROR_CODES } from '@shared/config';
import { notificationAdded } from '@shared/model/notifications';

const rawBaseQuery = fetchBaseQuery({ baseUrl: '/api' });

const getErrorCode = (data: unknown): string | undefined => {
  if (typeof data !== 'object' || data === null || !('error' in data)) {
    return undefined;
  }

  const error = data.error;
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return undefined;
  }

  return typeof error.code === 'string' ? error.code : undefined;
};

const getDescriptionKey = (status: number | string, code?: string): ParseKeys | void => {
  if (status === 400) {
    switch (code) {
      case ERROR_CODES.INVALID_REQUEST_BODY:
        return 'common.api.errors.invalidRequestBody';
    }
  }

  if (status === 413 && code === ERROR_CODES.PAYLOAD_TOO_LARGE) {
    return 'common.api.errors.requestBodyTooLarge';
  }
  if (status === 404 && code === ERROR_CODES.NOT_FOUND) {
    return 'common.api.errors.userNotFound';
  }
  if (status === 503 && code === ERROR_CODES.FORBIDDEN) {
    return 'common.api.errors.loginUnavailable';
  }
  if (status === 500 && code === ERROR_CODES.INTERNAL_ERROR) {
    return 'common.api.errors.internalError';
  }
};

const baseQueryWithErrorHandling: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && !api.signal.aborted) {
    const status = result.error.status === 'PARSING_ERROR'
      ? result.error.originalStatus
      : result.error.status;
    const code = 'data' in result.error ? getErrorCode(result.error.data) : undefined;

    const descriptionKey = getDescriptionKey(status, code);

    if (descriptionKey) {
      api.dispatch(notificationAdded({
        titleKey: 'common.api.errors.title',
        descriptionKey,
        variant: 'error',
      }));
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithErrorHandling,

  onSchemaFailure: (error, info) => {
    console.error(
      `[API] Unexpected response format. Query: ${info.endpoint}. Schema: ${error.schemaName}`,
    );
  },

  catchSchemaFailure: (): FetchBaseQueryError => ({
    status: 'CUSTOM_ERROR',
    error: 'Response does not match the schema',
  }),

  endpoints: () => ({}),
});

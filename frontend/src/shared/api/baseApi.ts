import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { ParseKeys } from 'i18next';

import {
  INTERNAL_ERROR,
  INVALID_REQUEST_BODY,
  INVALID_USER_ID,
  LOGIN_UNAVAILABLE,
  REQUEST_BODY_TOO_LARGE,
  USER_NOT_FOUND,
  VALIDATION_FAILED,
} from '@shared/config';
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

const getDescriptionKey = (status: number | string, code?: string): ParseKeys => {
  if (status === 400) {
    switch (code) {
      case INVALID_REQUEST_BODY:
        return 'common.api.errors.invalidRequestBody';
      case VALIDATION_FAILED:
        return 'common.api.errors.validationFailed';
      case INVALID_USER_ID:
        return 'common.api.errors.invalidUserId';
    }
  }

  if (status === 413 && code === REQUEST_BODY_TOO_LARGE) {
    return 'common.api.errors.requestBodyTooLarge';
  }
  if (status === 404 && code === USER_NOT_FOUND) {
    return 'common.api.errors.userNotFound';
  }
  if (status === 503 && code === LOGIN_UNAVAILABLE) {
    return 'common.api.errors.loginUnavailable';
  }
  if (status === 500 && code === INTERNAL_ERROR) {
    return 'common.api.errors.internalError';
  }

  return 'common.api.errors.generic';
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

    api.dispatch(notificationAdded({
      titleKey: 'common.api.errors.title',
      descriptionKey: getDescriptionKey(status, code),
      variant: 'error',
    }));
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

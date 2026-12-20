import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
  }),

  tagTypes: ['User'],

  onSchemaFailure: (error, info) => {
    console.error(
      `[API] Format Error.
      Query: ${info.endpoint}.
      Schema: ${error.schemaName}.
      ${error}`,
    );
  },

  catchSchemaFailure: (): FetchBaseQueryError => ({
    status: 'CUSTOM_ERROR',
    error: 'Response does not match the schema',
  }),

  endpoints: () => ({}),
});

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { AuthResponse, User } from '../../models/user.model'

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api' }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<AuthResponse, { username: string; email: string; password: string; name?: string }>({
      query: (payload) => ({
        url: '/register',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
})

export const { useLoginMutation, useRegisterMutation } = authApi

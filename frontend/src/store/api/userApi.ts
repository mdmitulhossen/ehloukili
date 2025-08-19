import { User } from '@/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
        credentials: 'include',
    }),
    tagTypes: ['User'],
    endpoints: (builder) => ({
        getProfile: builder.query<User, void>({
            query: () => '/user/profile',
            providesTags: ['User'],
        }),
        updateProfile: builder.mutation<User, Partial<User>>({
            query: (userData) => ({
                url: '/user/profile',
                method: 'PUT',
                body: userData,
            }),
            invalidatesTags: ['User'],
        }),
        changePassword: builder.mutation<void, { currentPassword: string; newPassword: string }>({
            query: (passwords) => ({
                url: '/user/change-password',
                method: 'POST',
                body: passwords,
            }),
        }),
        deleteAccount: builder.mutation<void, void>({
            query: () => ({
                url: '/user/account',
                method: 'DELETE',
            }),
        }),
    }),
})

export const {
    useGetProfileQuery,
    useUpdateProfileMutation,
    useChangePasswordMutation,
    useDeleteAccountMutation,
} = userApi

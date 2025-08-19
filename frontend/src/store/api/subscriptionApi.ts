import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface SubscriptionPlan {
    id: number
    name: string
    price: number
    interval: 'monthly' | 'yearly'
    features: string[]
    maxProperties: number
    isPopular?: boolean
}

export interface Subscription {
    id: number
    planId: number
    status: 'active' | 'canceled' | 'past_due' | 'unpaid'
    currentPeriodStart: string
    currentPeriodEnd: string
    cancelAtPeriodEnd: boolean
    plan: SubscriptionPlan
}

export const subscriptionApi = createApi({
    reducerPath: 'subscriptionApi',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
        credentials: 'include',
    }),
    tagTypes: ['Subscription', 'SubscriptionPlan'],
    endpoints: (builder) => ({
        getPlans: builder.query<SubscriptionPlan[], void>({
            query: () => '/subscription/plans',
            providesTags: ['SubscriptionPlan'],
        }),
        getCurrentSubscription: builder.query<Subscription | null, void>({
            query: () => '/subscription/current',
            providesTags: ['Subscription'],
        }),
        createSubscription: builder.mutation<{ clientSecret: string }, { planId: number; interval: 'monthly' | 'yearly' }>({
            query: (subscriptionData) => ({
                url: '/subscription/create',
                method: 'POST',
                body: subscriptionData,
            }),
            invalidatesTags: ['Subscription'],
        }),
        cancelSubscription: builder.mutation<void, void>({
            query: () => ({
                url: '/subscription/cancel',
                method: 'POST',
            }),
            invalidatesTags: ['Subscription'],
        }),
        reactivateSubscription: builder.mutation<void, void>({
            query: () => ({
                url: '/subscription/reactivate',
                method: 'POST',
            }),
            invalidatesTags: ['Subscription'],
        }),
        updatePaymentMethod: builder.mutation<{ clientSecret: string }, void>({
            query: () => ({
                url: '/subscription/update-payment-method',
                method: 'POST',
            }),
        }),
    }),
})

export const {
    useGetPlansQuery,
    useGetCurrentSubscriptionQuery,
    useCreateSubscriptionMutation,
    useCancelSubscriptionMutation,
    useReactivateSubscriptionMutation,
    useUpdatePaymentMethodMutation,
} = subscriptionApi

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Property, PropertyFilter, PropertyForm, SearchResult, ApiResponse, PaginatedResponse } from '@/types'

export const propertyApi = createApi({
  reducerPath: 'propertyApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_API_URL}/properties`,
    credentials: 'include',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['Property', 'Properties'],
  endpoints: (builder) => ({
    // Get all properties with filters
    getProperties: builder.query<PaginatedResponse<Property>, PropertyFilter>({
      query: (filters) => ({
        url: '/',
        params: filters,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Property' as const, id })),
              { type: 'Properties', id: 'LIST' },
            ]
          : [{ type: 'Properties', id: 'LIST' }],
    }),

    // Get property by ID
    getProperty: builder.query<ApiResponse<Property>, number>({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'Property', id }],
    }),

    // Create new property
    createProperty: builder.mutation<ApiResponse<Property>, PropertyForm>({
      query: (propertyData) => ({
        url: '/',
        method: 'POST',
        body: propertyData,
      }),
      invalidatesTags: [{ type: 'Properties', id: 'LIST' }],
    }),

    // Update property
    updateProperty: builder.mutation<ApiResponse<Property>, { id: number; data: Partial<PropertyForm> }>({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Property', id },
        { type: 'Properties', id: 'LIST' },
      ],
    }),

    // Delete property
    deleteProperty: builder.mutation<ApiResponse<null>, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Properties', id: 'LIST' }],
    }),

    // Search properties
    searchProperties: builder.query<SearchResult, PropertyFilter>({
      query: (filters) => ({
        url: '/search',
        params: filters,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.properties.map(({ id }) => ({ type: 'Property' as const, id })),
              { type: 'Properties', id: 'SEARCH' },
            ]
          : [{ type: 'Properties', id: 'SEARCH' }],
    }),

    // Get properties by user
    getUserProperties: builder.query<PaginatedResponse<Property>, { userId: number; page?: number }>({
      query: ({ userId, page = 1 }) => ({
        url: `/user/${userId}`,
        params: { page },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Property' as const, id })),
              { type: 'Properties', id: 'USER' },
            ]
          : [{ type: 'Properties', id: 'USER' }],
    }),

    // Get similar properties
    getSimilarProperties: builder.query<ApiResponse<Property[]>, { propertyId: number; limit?: number }>({
      query: ({ propertyId, limit = 6 }) => ({
        url: `/${propertyId}/similar`,
        params: { limit },
      }),
    }),

    // Get nearby properties
    getNearbyProperties: builder.query<ApiResponse<Property[]>, { latitude: number; longitude: number; radius?: number }>({
      query: ({ latitude, longitude, radius = 5000 }) => ({
        url: '/nearby',
        params: { latitude, longitude, radius },
      }),
    }),

    // Get properties with travel time
    getPropertiesWithTravelTime: builder.query<ApiResponse<Property[]>, { 
      latitude: number; 
      longitude: number; 
      mode: 'driving' | 'walking' | 'bicycling' | 'transit';
      maxTime: number;
    }>({
      query: ({ latitude, longitude, mode, maxTime }) => ({
        url: '/travel-time',
        params: { latitude, longitude, mode, max_time: maxTime },
      }),
    }),

    // Save property to favorites
    saveProperty: builder.mutation<ApiResponse<null>, number>({
      query: (propertyId) => ({
        url: `/${propertyId}/save`,
        method: 'POST',
      }),
    }),

    // Remove property from favorites
    unsaveProperty: builder.mutation<ApiResponse<null>, number>({
      query: (propertyId) => ({
        url: `/${propertyId}/unsave`,
        method: 'DELETE',
      }),
    }),

    // Get saved properties
    getSavedProperties: builder.query<PaginatedResponse<Property>, { page?: number }>({
      query: ({ page = 1 }) => ({
        url: '/saved',
        params: { page },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Property' as const, id })),
              { type: 'Properties', id: 'SAVED' },
            ]
          : [{ type: 'Properties', id: 'SAVED' }],
    }),

    // Upload property images
    uploadImages: builder.mutation<ApiResponse<{ images: string[] }>, { propertyId: number; images: File[] }>({
      query: ({ propertyId, images }) => {
        const formData = new FormData()
        images.forEach((image) => {
          formData.append('images[]', image)
        })
        
        return {
          url: `/${propertyId}/images`,
          method: 'POST',
          body: formData,
          headers: {
            // Don't set Content-Type, let the browser set it with boundary
          },
        }
      },
      invalidatesTags: (result, error, { propertyId }) => [
        { type: 'Property', id: propertyId },
        { type: 'Properties', id: 'LIST' },
      ],
    }),

    // Delete property image
    deleteImage: builder.mutation<ApiResponse<null>, { propertyId: number; imageId: number }>({
      query: ({ propertyId, imageId }) => ({
        url: `/${propertyId}/images/${imageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { propertyId }) => [
        { type: 'Property', id: propertyId },
        { type: 'Properties', id: 'LIST' },
      ],
    }),

    // Get property statistics
    getPropertyStats: builder.query<ApiResponse<any>, void>({
      query: () => '/stats',
    }),

    // Get property analytics
    getPropertyAnalytics: builder.query<ApiResponse<any>, { propertyId: number; period?: string }>({
      query: ({ propertyId, period = '30d' }) => ({
        url: `/${propertyId}/analytics`,
        params: { period },
      }),
    }),
  }),
})

export const {
  useGetPropertiesQuery,
  useGetPropertyQuery,
  useCreatePropertyMutation,
  useUpdatePropertyMutation,
  useDeletePropertyMutation,
  useSearchPropertiesQuery,
  useGetUserPropertiesQuery,
  useGetSimilarPropertiesQuery,
  useGetNearbyPropertiesQuery,
  useGetPropertiesWithTravelTimeQuery,
  useSavePropertyMutation,
  useUnsavePropertyMutation,
  useGetSavedPropertiesQuery,
  useUploadImagesMutation,
  useDeleteImageMutation,
  useGetPropertyStatsQuery,
  useGetPropertyAnalyticsQuery,
} = propertyApi

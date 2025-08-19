import { configureStore } from '@reduxjs/toolkit'
import { propertyApi } from './api/propertyApi'
import { authApi } from './api/authApi'
import { userApi } from './api/userApi'
import { subscriptionApi } from './api/subscriptionApi'
import authReducer from './slices/authSlice'
import uiReducer from './slices/uiSlice'
import searchReducer from './slices/searchSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    search: searchReducer,
    [propertyApi.reducerPath]: propertyApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [subscriptionApi.reducerPath]: subscriptionApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(
      propertyApi.middleware,
      authApi.middleware,
      userApi.middleware,
      subscriptionApi.middleware
    ),
  devTools: process.env.NODE_ENV !== 'production',
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

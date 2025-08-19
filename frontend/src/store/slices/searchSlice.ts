import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { PropertyFilter, Property, SearchResult } from '@/types'

interface SearchState {
  filters: PropertyFilter
  results: Property[]
  total: number
  currentPage: number
  lastPage: number
  perPage: number
  isLoading: boolean
  error: string | null
  viewMode: 'grid' | 'list' | 'map'
  sortBy: 'price' | 'date' | 'distance' | 'area'
  sortOrder: 'asc' | 'desc'
  savedSearches: any[]
  recentSearches: string[]
}

const initialState: SearchState = {
  filters: {
    page: 1,
    per_page: 12,
    sort_by: 'date',
    sort_order: 'desc',
  },
  results: [],
  total: 0,
  currentPage: 1,
  lastPage: 1,
  perPage: 12,
  isLoading: false,
  error: null,
  viewMode: 'grid',
  sortBy: 'date',
  sortOrder: 'desc',
  savedSearches: [],
  recentSearches: [],
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<PropertyFilter>>) => {
      state.filters = { ...state.filters, ...action.payload }
      state.currentPage = 1 // Reset to first page when filters change
    },
    resetFilters: (state) => {
      state.filters = {
        page: 1,
        per_page: 12,
        sort_by: 'date',
        sort_order: 'desc',
      }
      state.currentPage = 1
    },
    setResults: (state, action: PayloadAction<SearchResult>) => {
      state.results = action.payload.properties
      state.total = action.payload.total
      state.currentPage = action.payload.current_page
      state.lastPage = action.payload.last_page
      state.perPage = action.payload.per_page
      state.isLoading = false
      state.error = null
    },
    setViewMode: (state, action: PayloadAction<'grid' | 'list' | 'map'>) => {
      state.viewMode = action.payload
    },
    setSortBy: (state, action: PayloadAction<'price' | 'date' | 'distance' | 'area'>) => {
      state.sortBy = action.payload
      state.filters.sort_by = action.payload
    },
    setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortOrder = action.payload
      state.filters.sort_order = action.payload
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
      state.filters.page = action.payload
    },
    setPerPage: (state, action: PayloadAction<number>) => {
      state.perPage = action.payload
      state.filters.per_page = action.payload
      state.currentPage = 1
    },
    addSavedSearch: (state, action: PayloadAction<any>) => {
      state.savedSearches.push(action.payload)
    },
    removeSavedSearch: (state, action: PayloadAction<number>) => {
      state.savedSearches = state.savedSearches.filter(search => search.id !== action.payload)
    },
    addRecentSearch: (state, action: PayloadAction<string>) => {
      const search = action.payload
      state.recentSearches = [
        search,
        ...state.recentSearches.filter(s => s !== search)
      ].slice(0, 10) // Keep only last 10 searches
    },
    clearRecentSearches: (state) => {
      state.recentSearches = []
    },
    updatePropertyInResults: (state, action: PayloadAction<Property>) => {
      const index = state.results.findIndex(property => property.id === action.payload.id)
      if (index !== -1) {
        state.results[index] = action.payload
      }
    },
    removePropertyFromResults: (state, action: PayloadAction<number>) => {
      state.results = state.results.filter(property => property.id !== action.payload)
      state.total = Math.max(0, state.total - 1)
    },
    clearResults: (state) => {
      state.results = []
      state.total = 0
      state.currentPage = 1
      state.lastPage = 1
    },
  },
})

export const {
  setLoading,
  setError,
  setFilters,
  resetFilters,
  setResults,
  setViewMode,
  setSortBy,
  setSortOrder,
  setPage,
  setPerPage,
  addSavedSearch,
  removeSavedSearch,
  addRecentSearch,
  clearRecentSearches,
  updatePropertyInResults,
  removePropertyFromResults,
  clearResults,
} = searchSlice.actions

export default searchSlice.reducer

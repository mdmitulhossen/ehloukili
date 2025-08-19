import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Modal, Toast } from '@/types'

interface UIState {
  modals: Modal[]
  toasts: Toast[]
  isLoading: boolean
  sidebarOpen: boolean
  searchDrawerOpen: boolean
  filterDrawerOpen: boolean
  theme: 'light' | 'dark'
}

const initialState: UIState = {
  modals: [],
  toasts: [],
  isLoading: false,
  sidebarOpen: false,
  searchDrawerOpen: false,
  filterDrawerOpen: false,
  theme: 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    openModal: (state, action: PayloadAction<Omit<Modal, 'isOpen'>>) => {
      state.modals.push({ ...action.payload, isOpen: true })
    },
    closeModal: (state, action: PayloadAction<string>) => {
      const modalIndex = state.modals.findIndex(modal => modal.id === action.payload)
      if (modalIndex !== -1) {
        state.modals[modalIndex].isOpen = false
      }
    },
    removeModal: (state, action: PayloadAction<string>) => {
      state.modals = state.modals.filter(modal => modal.id !== action.payload)
    },
    addToast: (state, action: PayloadAction<Omit<Toast, 'id'>>) => {
      const id = Math.random().toString(36).substr(2, 9)
      state.toasts.push({ ...action.payload, id })
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter(toast => toast.id !== action.payload)
    },
    clearToasts: (state) => {
      state.toasts = []
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    toggleSearchDrawer: (state) => {
      state.searchDrawerOpen = !state.searchDrawerOpen
    },
    setSearchDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.searchDrawerOpen = action.payload
    },
    toggleFilterDrawer: (state) => {
      state.filterDrawerOpen = !state.filterDrawerOpen
    },
    setFilterDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.filterDrawerOpen = action.payload
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
  },
})

export const {
  setLoading,
  openModal,
  closeModal,
  removeModal,
  addToast,
  removeToast,
  clearToasts,
  toggleSidebar,
  setSidebarOpen,
  toggleSearchDrawer,
  setSearchDrawerOpen,
  toggleFilterDrawer,
  setFilterDrawerOpen,
  setTheme,
  toggleTheme,
} = uiSlice.actions

export default uiSlice.reducer

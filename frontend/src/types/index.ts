// User Types
export interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'agent' | 'admin'
  avatar?: string
  phone?: string
  email_verified_at?: string
  created_at: string
  updated_at: string
}

export interface UserProfile extends User {
  properties_count: number
  subscription?: Subscription
  saved_properties: Property[]
  saved_searches: SavedSearch[]
}

// Property Types
export interface Property {
  id: number
  title: string
  description: string
  price: number
  price_type: 'monthly' | 'weekly' | 'daily'
  property_type: 'apartment' | 'house' | 'condo' | 'studio' | 'townhouse' | 'villa'
  status: 'available' | 'rented' | 'pending' | 'inactive'
  bedrooms: number
  bathrooms: number
  area: number
  area_unit: 'sqft' | 'sqm'
  floor: number
  total_floors: number
  year_built?: number
  energy_label?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
  furnished: boolean
  parking: boolean
  balcony: boolean
  garden: boolean
  elevator: boolean
  air_conditioning: boolean
  heating: boolean
  internet: boolean
  pets_allowed: boolean
  smoking_allowed: boolean
  latitude: number
  longitude: number
  address: string
  city: string
  state: string
  zip_code: string
  country: string
  images: PropertyImage[]
  amenities: string[]
  highlights: string[]
  user_id: number
  user: User
  created_at: string
  updated_at: string
  distance?: number
  travel_time?: TravelTime
}

export interface PropertyImage {
  id: number
  property_id: number
  url: string
  alt: string
  is_primary: boolean
  order: number
  created_at: string
}

export interface PropertyFilter {
  search?: string
  property_type?: string[]
  price_min?: number
  price_max?: number
  bedrooms?: number[]
  bathrooms?: number[]
  area_min?: number
  area_max?: number
  energy_label?: string[]
  furnished?: boolean
  parking?: boolean
  balcony?: boolean
  garden?: boolean
  elevator?: boolean
  air_conditioning?: boolean
  heating?: boolean
  internet?: boolean
  pets_allowed?: boolean
  smoking_allowed?: boolean
  city?: string
  state?: string
  zip_code?: string
  latitude?: number
  longitude?: number
  radius?: number
  travel_mode?: 'driving' | 'walking' | 'bicycling' | 'transit'
  travel_time?: number
  sort_by?: 'price' | 'date' | 'distance' | 'area'
  sort_order?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Search Types
export interface SavedSearch {
  id: number
  user_id: number
  name: string
  filters: PropertyFilter
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface SearchResult {
  properties: Property[]
  total: number
  current_page: number
  last_page: number
  per_page: number
  from: number
  to: number
}

// Travel Time Types
export interface TravelTime {
  mode: 'driving' | 'walking' | 'bicycling' | 'transit'
  duration: number
  distance: number
  duration_text: string
  distance_text: string
}

// Subscription Types
export interface Subscription {
  id: number
  user_id: number
  plan_id: number
  plan: SubscriptionPlan
  status: 'active' | 'canceled' | 'past_due' | 'unpaid'
  stripe_subscription_id?: string
  current_period_start: string
  current_period_end: string
  canceled_at?: string
  created_at: string
  updated_at: string
}

export interface SubscriptionPlan {
  id: number
  name: string
  description: string
  price: number
  currency: string
  interval: 'month' | 'year'
  properties_limit: number
  features: string[]
  stripe_price_id?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

// Alert Types
export interface Alert {
  id: number
  user_id: number
  type: 'new_listing' | 'price_change' | 'market_update'
  title: string
  message: string
  data?: Record<string, any>
  is_read: boolean
  created_at: string
}

// Market Insights Types
export interface MarketInsight {
  id: number
  property_id?: number
  type: 'value_estimate' | 'trend' | 'comparison'
  title: string
  description: string
  data: Record<string, any>
  created_at: string
}

export interface PropertyValue {
  estimated_value: number
  confidence: number
  factors: string[]
  last_updated: string
}

// API Response Types
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

// Form Types
export interface LoginForm {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  password_confirmation: string
  role: 'user' | 'agent'
  phone?: string
  terms: boolean
}

export interface PropertyForm {
  title: string
  description: string
  price: number
  price_type: 'monthly' | 'weekly' | 'daily'
  property_type: 'apartment' | 'house' | 'condo' | 'studio' | 'townhouse' | 'villa'
  bedrooms: number
  bathrooms: number
  area: number
  area_unit: 'sqft' | 'sqm'
  floor?: number
  total_floors?: number
  year_built?: number
  energy_label?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
  furnished: boolean
  parking: boolean
  balcony: boolean
  garden: boolean
  elevator: boolean
  air_conditioning: boolean
  heating: boolean
  internet: boolean
  pets_allowed: boolean
  smoking_allowed: boolean
  address: string
  city: string
  state: string
  zip_code: string
  country: string
  latitude: number
  longitude: number
  amenities: string[]
  highlights: string[]
  images: File[]
}

// UI Types
export interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message?: string
  duration?: number
}

export interface Modal {
  id: string
  isOpen: boolean
  component: React.ComponentType<any>
  props?: Record<string, any>
}

// Map Types
export interface MapMarker {
  id: number
  latitude: number
  longitude: number
  property: Property
  cluster?: boolean
  properties?: Property[]
}

export interface MapBounds {
  north: number
  south: number
  east: number
  west: number
}

// Analytics Types
export interface Analytics {
  total_properties: number
  available_properties: number
  rented_properties: number
  average_price: number
  price_range: {
    min: number
    max: number
  }
  popular_cities: Array<{
    city: string
    count: number
  }>
  property_types: Array<{
    type: string
    count: number
  }>
  monthly_trends: Array<{
    month: string
    listings: number
    average_price: number
  }>
}

// Error Types
export interface ApiError {
  message: string
  errors?: Record<string, string[]>
  status: number
}

// File Upload Types
export interface UploadedFile {
  id: string
  name: string
  url: string
  size: number
  type: string
  progress: number
  status: 'uploading' | 'success' | 'error'
}

// Notification Types
export interface Notification {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
  autoClose?: boolean
  duration?: number
}

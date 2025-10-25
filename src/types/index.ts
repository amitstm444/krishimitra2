// Global TypeScript types for KrishiMitra application

export interface User {
  name: string
  mobile: string
  location: LocationData
  loginTime: string
  language: 'hi' | 'en'
}

export interface LocationData {
  latitude: number
  longitude: number
  city?: string
  state?: string
  country?: string
}

export interface WeatherData {
  temperature: number
  humidity: number
  windSpeed: number
  pressure: number
  visibility: number
  condition: string
  icon: string
  location: string
  timestamp: string
}

export interface WeatherForecast {
  date: string
  maxTemp: number
  minTemp: number
  condition: string
  icon: string
  humidity: number
  windSpeed: number
  precipitation: number
}

export interface CropRecommendation {
  cropId: string
  name: string
  confidence: number
  sowingWindow: string
  expectedYield: string
  waterRequirement: string
  fertilizers: string[]
  pesticides: string[]
  marketPrice: string
  reasons: string[]
  season: 'kharif' | 'rabi' | 'zaid'
}

export interface PestDetectionResult {
  pestId: string
  name: string
  confidence: number
  type: 'pest' | 'disease' | 'nutrient_deficiency'
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  safetyNotes: string[]
  severity: 'low' | 'medium' | 'high'
  imageUrl?: string
}

export interface MarketPrice {
  cropName: string
  variety?: string
  market: string
  state: string
  district: string
  minPrice: number
  maxPrice: number
  modalPrice: number
  priceUnit: string
  date: string
  change: number
  changePercent: number
}

export interface GovernmentScheme {
  id: string
  name: string
  description: string
  category: 'subsidy' | 'loan' | 'insurance' | 'training' | 'equipment' | 'welfare'
  eligibility: string[]
  benefits: string[]
  applicationProcess: string[]
  requiredDocuments: string[]
  deadline?: string
  contactInfo: {
    helpline?: string
    website?: string
    email?: string
  }
  status: 'active' | 'upcoming' | 'closed'
}

export interface VoiceAssistantMessage {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: string
  isVoice?: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface CacheEntry<T> {
  data: T
  timestamp: number
  ttl: number
}

export interface OfflineData {
  weather?: WeatherData
  marketPrices?: MarketPrice[]
  schemes?: GovernmentScheme[]
  lastSync: string
}

export interface FormValidation {
  isValid: boolean
  errors: Record<string, string>
}

export interface NetworkStatus {
  isOnline: boolean
  connectionType?: string
  effectiveType?: string
}

// Soil types enum
export enum SoilType {
  CLAYEY = 'clayey',
  SANDY = 'sandy',
  LOAMY = 'loamy',
  BLACK = 'black',
  RED = 'red',
  ALLUVIAL = 'alluvial'
}

// Crop seasons enum
export enum CropSeason {
  KHARIF = 'kharif',
  RABI = 'rabi',
  ZAID = 'zaid'
}

// Language type
export type Language = 'hi' | 'en'

// Navigation routes
export type NavigationRoute = 
  | '/dashboard'
  | '/crop-advisory'
  | '/pest-detector'
  | '/weather'
  | '/market-prices'
  | '/assistant'
  | '/schemes'
  | '/profile'
  | '/settings'

// Error types
export interface AppError {
  code: string
  message: string
  details?: any
}

export class NetworkError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message)
    this.name = 'NetworkError'
  }
}

export class ValidationError extends Error {
  constructor(message: string, public field?: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class LocationError extends Error {
  constructor(message: string, public code?: number) {
    super(message)
    this.name = 'LocationError'
  }
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>

// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface LoadingState {
  isLoading: boolean
  error?: string | null
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export interface SearchFilterProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  filters?: Record<string, any>
  onFilterChange?: (filters: Record<string, any>) => void
}

// Service worker types
export interface ServiceWorkerMessage {
  type: 'SKIP_WAITING' | 'CACHE_UPDATE' | 'SYNC_DATA'
  payload?: any
}

// PWA types
export interface PWAInstallPrompt extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

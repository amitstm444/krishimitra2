// Utility functions for KrishiMitra application
import { LocationData, User, FormValidation } from '@/types'

// Date and Time Utilities
export const dateUtils = {
  formatDate: (date: Date | string, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(d)
  },

  formatTime: (date: Date | string, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(d)
  },

  formatDateTime: (date: Date | string, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(d)
  },

  getRelativeTime: (date: Date | string, locale: 'hi' | 'en' = 'hi'): string => {
    const d = typeof date === 'string' ? new Date(date) : date
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (locale === 'hi') {
      if (diffMins < 1) return 'अभी'
      if (diffMins < 60) return `${diffMins} मिनट पहले`
      if (diffHours < 24) return `${diffHours} घंटे पहले`
      if (diffDays < 7) return `${diffDays} दिन पहले`
      return dateUtils.formatDate(d, 'hi-IN')
    } else {
      if (diffMins < 1) return 'now'
      if (diffMins < 60) return `${diffMins} minutes ago`
      if (diffHours < 24) return `${diffHours} hours ago`
      if (diffDays < 7) return `${diffDays} days ago`
      return dateUtils.formatDate(d, 'en-IN')
    }
  },

  isToday: (date: Date | string): boolean => {
    const d = typeof date === 'string' ? new Date(date) : date
    const today = new Date()
    return d.toDateString() === today.toDateString()
  },

  addDays: (date: Date, days: number): Date => {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
  }
}

// Number and Currency Utilities
export const numberUtils = {
  formatNumber: (num: number, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    return new Intl.NumberFormat(locale).format(num)
  },

  formatCurrency: (amount: number, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(amount)
  },

  formatCompactNumber: (num: number, locale: 'hi-IN' | 'en-IN' = 'hi-IN'): string => {
    return new Intl.NumberFormat(locale, {
      notation: 'compact',
      compactDisplay: 'short'
    }).format(num)
  },

  roundToDecimal: (num: number, decimals: number = 2): number => {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals)
  },

  clamp: (num: number, min: number, max: number): number => {
    return Math.min(Math.max(num, min), max)
  }
}

// String Utilities
export const stringUtils = {
  capitalize: (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
  },

  truncate: (str: string, length: number, suffix: string = '...'): string => {
    if (str.length <= length) return str
    return str.slice(0, length - suffix.length) + suffix
  },

  slugify: (str: string): string => {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  },

  removeAccents: (str: string): string => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  },

  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  isValidMobile: (mobile: string): boolean => {
    const mobileRegex = /^[6-9]\d{9}$/
    return mobileRegex.test(mobile)
  },

  generateId: (prefix: string = ''): string => {
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substr(2, 5)
    return prefix ? `${prefix}_${timestamp}_${random}` : `${timestamp}_${random}`
  }
}

// Location Utilities
export const locationUtils = {
  calculateDistance: (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  },

  formatCoordinates: (lat: number, lon: number): string => {
    const latDir = lat >= 0 ? 'N' : 'S'
    const lonDir = lon >= 0 ? 'E' : 'W'
    return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lon).toFixed(4)}°${lonDir}`
  },

  isValidCoordinates: (lat: number, lon: number): boolean => {
    return lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180
  },

  getCurrentPosition: (): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        (error) => {
          reject(new Error(`Location error: ${error.message}`))
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        }
      )
    })
  }
}

// Form Validation Utilities
export const validationUtils = {
  validateName: (name: string): FormValidation => {
    const trimmed = name.trim()
    if (!trimmed) {
      return { isValid: false, errors: { name: 'Name is required' } }
    }
    if (trimmed.length < 2) {
      return { isValid: false, errors: { name: 'Name must be at least 2 characters' } }
    }
    if (trimmed.length > 50) {
      return { isValid: false, errors: { name: 'Name must be less than 50 characters' } }
    }
    if (!/^[a-zA-Z\s\u0900-\u097F]+$/.test(trimmed)) {
      return { isValid: false, errors: { name: 'Name can only contain letters and spaces' } }
    }
    return { isValid: true, errors: {} }
  },

  validateMobile: (mobile: string): FormValidation => {
    const cleaned = mobile.replace(/\D/g, '')
    if (!cleaned) {
      return { isValid: false, errors: { mobile: 'Mobile number is required' } }
    }
    if (cleaned.length !== 10) {
      return { isValid: false, errors: { mobile: 'Mobile number must be 10 digits' } }
    }
    if (!/^[6-9]/.test(cleaned)) {
      return { isValid: false, errors: { mobile: 'Mobile number must start with 6, 7, 8, or 9' } }
    }
    return { isValid: true, errors: {} }
  },

  validateLocation: (location: LocationData | null): FormValidation => {
    if (!location) {
      return { isValid: false, errors: { location: 'Location is required' } }
    }
    if (!locationUtils.isValidCoordinates(location.latitude, location.longitude)) {
      return { isValid: false, errors: { location: 'Invalid coordinates' } }
    }
    return { isValid: true, errors: {} }
  },

  validateForm: (data: Record<string, any>, rules: Record<string, (value: any) => FormValidation>): FormValidation => {
    const errors: Record<string, string> = {}
    let isValid = true

    for (const [field, validator] of Object.entries(rules)) {
      const result = validator(data[field])
      if (!result.isValid) {
        isValid = false
        Object.assign(errors, result.errors)
      }
    }

    return { isValid, errors }
  }
}

// Storage Utilities
export const storageUtils = {
  setItem: <T>(key: string, value: T): boolean => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.warn('Failed to save to localStorage:', error)
      return false
    }
  },

  getItem: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.warn('Failed to read from localStorage:', error)
      return null
    }
  },

  removeItem: (key: string): boolean => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.warn('Failed to remove from localStorage:', error)
      return false
    }
  },

  clear: (): boolean => {
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.warn('Failed to clear localStorage:', error)
      return false
    }
  },

  getStorageSize: (): number => {
    try {
      let total = 0
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          total += localStorage[key].length + key.length
        }
      }
      return total
    } catch (error) {
      return 0
    }
  }
}

// Image Utilities
export const imageUtils = {
  compressImage: (file: File, maxWidth: number = 800, quality: number = 0.8): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const img = new Image()

      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height)
        canvas.width = img.width * ratio
        canvas.height = img.height * ratio

        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(resolve, 'image/jpeg', quality)
      }

      img.onerror = reject
      img.src = URL.createObjectURL(file)
    })
  },

  getImageDimensions: (file: File): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        resolve({ width: img.width, height: img.height })
        URL.revokeObjectURL(img.src)
      }
      img.onerror = reject
      img.src = URL.createObjectURL(file)
    })
  },

  isValidImageFile: (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    const maxSize = 10 * 1024 * 1024 // 10MB
    return validTypes.includes(file.type) && file.size <= maxSize
  }
}

// Device Utilities
export const deviceUtils = {
  isMobile: (): boolean => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  },

  isIOS: (): boolean => {
    return /iPad|iPhone|iPod/.test(navigator.userAgent)
  },

  isAndroid: (): boolean => {
    return /Android/.test(navigator.userAgent)
  },

  getDeviceInfo: () => {
    return {
      isMobile: deviceUtils.isMobile(),
      isIOS: deviceUtils.isIOS(),
      isAndroid: deviceUtils.isAndroid(),
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine
    }
  },

  vibrate: (pattern: number | number[] = 200): boolean => {
    if ('vibrate' in navigator) {
      return navigator.vibrate(pattern)
    }
    return false
  }
}

// Performance Utilities
export const performanceUtils = {
  debounce: <T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void => {
    let timeout: NodeJS.Timeout
    return (...args: Parameters<T>) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => func(...args), wait)
    }
  },

  throttle: <T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void => {
    let inThrottle: boolean
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  },

  measurePerformance: (name: string, fn: () => void): number => {
    const start = performance.now()
    fn()
    const end = performance.now()
    const duration = end - start
    console.log(`${name} took ${duration.toFixed(2)} milliseconds`)
    return duration
  }
}

// Export all utilities
export default {
  dateUtils,
  numberUtils,
  stringUtils,
  locationUtils,
  validationUtils,
  storageUtils,
  imageUtils,
  deviceUtils,
  performanceUtils
}

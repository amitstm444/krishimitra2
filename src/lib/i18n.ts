// Internationalization utilities for KrishiMitra
'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

export type Language = 'hi' | 'en'

export interface Translations {
  [key: string]: string | string[] | Translations
}

// Hindi translations (primary language)
export const hindiTranslations: Translations = {
  // Common
  common: {
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफल',
    cancel: 'रद्द करें',
    save: 'सेव करें',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    close: 'बंद करें',
    back: 'वापस',
    next: 'आगे',
    previous: 'पिछला',
    search: 'खोजें',
    filter: 'फिल्टर',
    clear: 'साफ करें',
    submit: 'जमा करें',
    retry: 'पुनः प्रयास करें',
    refresh: 'रिफ्रेश करें',
    offline: 'ऑफलाइन',
    online: 'ऑनलाइन',
    yes: 'हाँ',
    no: 'नहीं',
    ok: 'ठीक है'
  },

  // Navigation
  nav: {
    dashboard: 'डैशबोर्ड',
    cropAdvisory: 'फसल सलाह',
    pestDetector: 'कीट पहचान',
    weather: 'मौसम',
    marketPrices: 'मंडी भाव',
    assistant: 'AI सहायक',
    schemes: 'सरकारी योजनाएं',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    logout: 'लॉग आउट'
  },

  // Login/Auth
  auth: {
    welcome: 'KrishiMitra में आपका स्वागत है',
    subtitle: 'आपका स्मार्ट खेती सहायक',
    enterDetails: 'अपनी जानकारी दर्ज करें',
    fullName: 'पूरा नाम',
    mobileNumber: 'मोबाइल नंबर',
    locationAccess: 'स्थान की अनुमति',
    enableLocation: 'स्थान सक्षम करें',
    locationEnabled: 'स्थान सक्षम है',
    startJourney: 'खेती की यात्रा शुरू करें',
    signingIn: 'साइन इन हो रहा है...',
    termsAgreement: 'जारी रखकर, आप हमारी सेवा की शर्तों और गोपनीयता नीति से सहमत हैं।'
  },

  // Dashboard
  dashboard: {
    welcome: 'स्वागत है',
    quickActions: 'त्वरित कार्य',
    recentActivity: 'हाल की गतिविधि',
    weatherToday: 'आज का मौसम',
    temperature: 'तापमान',
    humidity: 'नमी',
    windSpeed: 'हवा की गति',
    recommendations: 'सिफारिशें'
  },

  // Crop Advisory
  cropAdvisory: {
    title: 'फसल सलाह',
    soilType: 'मिट्टी का प्रकार',
    selectSoil: 'मिट्टी का प्रकार चुनें',
    getRecommendations: 'सिफारिशें प्राप्त करें',
    recommendations: 'सिफारिशें',
    sowingWindow: 'बुआई का समय',
    expectedYield: 'अपेक्षित उत्पादन',
    waterRequirement: 'पानी की आवश्यकता',
    fertilizers: 'उर्वरक',
    pesticides: 'कीटनाशक',
    marketPrice: 'बाजार भाव'
  },

  // Pest Detector
  pestDetector: {
    title: 'कीट पहचान',
    uploadImage: 'तस्वीर अपलोड करें',
    takePhoto: 'फोटो लें',
    analyzing: 'विश्लेषण हो रहा है...',
    results: 'परिणाम',
    confidence: 'विश्वसनीयता',
    symptoms: 'लक्षण',
    treatment: 'उपचार',
    prevention: 'बचाव',
    safetyNotes: 'सुरक्षा नोट्स',
    severity: {
      low: 'कम',
      medium: 'मध्यम',
      high: 'उच्च'
    }
  },

  // Weather
  weather: {
    title: 'मौसम',
    currentWeather: 'वर्तमान मौसम',
    forecast: 'पूर्वानुमान',
    alerts: 'चेतावनी',
    temperature: 'तापमान',
    humidity: 'नमी',
    windSpeed: 'हवा की गति',
    pressure: 'दबाव',
    visibility: 'दृश्यता'
  },

  // Market Prices
  marketPrices: {
    title: 'मंडी भाव',
    searchCrop: 'फसल खोजें',
    location: 'स्थान',
    price: 'भाव',
    change: 'बदलाव',
    lastUpdated: 'अंतिम अपडेट'
  },

  // Assistant
  assistant: {
    title: 'AI सहायक',
    askQuestion: 'प्रश्न पूछें',
    voiceInput: 'आवाज़ से पूछें',
    listening: 'सुन रहा है...',
    processing: 'प्रक्रिया हो रही है...',
    quickQuestions: [
      'मेरी फसल में पीले पत्ते क्यों हो रहे हैं?',
      'इस मौसम में कौन सी फसल बोऊं?',
      'कीट नियंत्रण के लिए क्या करूं?',
      'मिट्टी की जांच कैसे करूं?'
    ]
  },

  // Government Schemes
  schemes: {
    title: 'सरकारी योजनाएं',
    searchSchemes: 'योजना खोजें',
    category: 'श्रेणी',
    eligibility: 'पात्रता',
    benefits: 'लाभ',
    howToApply: 'आवेदन कैसे करें',
    documents: 'आवश्यक दस्तावेज',
    deadline: 'अंतिम तिथि'
  },

  // Offline
  offline: {
    title: 'ऑफलाइन मोड',
    dataSync: 'डेटा सिंक',
    cachedData: 'संग्रहीत डेटा',
    syncPending: 'सिंक लंबित',
    lastSync: 'अंतिम सिंक'
  },

  // Errors
  errors: {
    networkError: 'नेटवर्क त्रुटि',
    serverError: 'सर्वर त्रुटि',
    locationError: 'स्थान त्रुटि',
    cameraError: 'कैमरा त्रुटि',
    microphoneError: 'माइक्रोफोन त्रुटि',
    invalidInput: 'अमान्य इनपुट',
    tryAgain: 'पुनः प्रयास करें'
  }
}

// English translations
export const englishTranslations: Translations = {
  // Common
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    search: 'Search',
    filter: 'Filter',
    clear: 'Clear',
    submit: 'Submit',
    retry: 'Retry',
    refresh: 'Refresh',
    offline: 'Offline',
    online: 'Online',
    yes: 'Yes',
    no: 'No',
    ok: 'OK'
  },

  // Navigation
  nav: {
    dashboard: 'Dashboard',
    cropAdvisory: 'Crop Advisory',
    pestDetector: 'Pest Detector',
    weather: 'Weather',
    marketPrices: 'Market Prices',
    assistant: 'AI Assistant',
    schemes: 'Government Schemes',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout'
  },

  // Login/Auth
  auth: {
    welcome: 'Welcome to KrishiMitra',
    subtitle: 'Your Smart Farming Assistant',
    enterDetails: 'Enter your details to get started',
    fullName: 'Full Name',
    mobileNumber: 'Mobile Number',
    locationAccess: 'Location Access',
    enableLocation: 'Enable Location Access',
    locationEnabled: 'Location enabled',
    startJourney: 'Start Farming Journey',
    signingIn: 'Signing In...',
    termsAgreement: 'By continuing, you agree to our terms of service and privacy policy.'
  },

  // Dashboard
  dashboard: {
    welcome: 'Welcome',
    quickActions: 'Quick Actions',
    recentActivity: 'Recent Activity',
    weatherToday: 'Today\'s Weather',
    temperature: 'Temperature',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    recommendations: 'Recommendations'
  },

  // Crop Advisory
  cropAdvisory: {
    title: 'Crop Advisory',
    soilType: 'Soil Type',
    selectSoil: 'Select Soil Type',
    getRecommendations: 'Get Recommendations',
    recommendations: 'Recommendations',
    sowingWindow: 'Sowing Window',
    expectedYield: 'Expected Yield',
    waterRequirement: 'Water Requirement',
    fertilizers: 'Fertilizers',
    pesticides: 'Pesticides',
    marketPrice: 'Market Price'
  },

  // Pest Detector
  pestDetector: {
    title: 'Pest Detector',
    uploadImage: 'Upload Image',
    takePhoto: 'Take Photo',
    analyzing: 'Analyzing...',
    results: 'Results',
    confidence: 'Confidence',
    symptoms: 'Symptoms',
    treatment: 'Treatment',
    prevention: 'Prevention',
    safetyNotes: 'Safety Notes',
    severity: {
      low: 'Low',
      medium: 'Medium',
      high: 'High'
    }
  },

  // Weather
  weather: {
    title: 'Weather',
    currentWeather: 'Current Weather',
    forecast: 'Forecast',
    alerts: 'Alerts',
    temperature: 'Temperature',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    pressure: 'Pressure',
    visibility: 'Visibility'
  },

  // Market Prices
  marketPrices: {
    title: 'Market Prices',
    searchCrop: 'Search Crop',
    location: 'Location',
    price: 'Price',
    change: 'Change',
    lastUpdated: 'Last Updated'
  },

  // Assistant
  assistant: {
    title: 'AI Assistant',
    askQuestion: 'Ask a Question',
    voiceInput: 'Ask by Voice',
    listening: 'Listening...',
    processing: 'Processing...',
    quickQuestions: [
      'Why are my crop leaves turning yellow?',
      'Which crop should I plant this season?',
      'How to control pests?',
      'How to test soil quality?'
    ]
  },

  // Government Schemes
  schemes: {
    title: 'Government Schemes',
    searchSchemes: 'Search Schemes',
    category: 'Category',
    eligibility: 'Eligibility',
    benefits: 'Benefits',
    howToApply: 'How to Apply',
    documents: 'Required Documents',
    deadline: 'Deadline'
  },

  // Offline
  offline: {
    title: 'Offline Mode',
    dataSync: 'Data Sync',
    cachedData: 'Cached Data',
    syncPending: 'Sync Pending',
    lastSync: 'Last Sync'
  },

  // Errors
  errors: {
    networkError: 'Network Error',
    serverError: 'Server Error',
    locationError: 'Location Error',
    cameraError: 'Camera Error',
    microphoneError: 'Microphone Error',
    invalidInput: 'Invalid Input',
    tryAgain: 'Try Again'
  }
}

// I18n Manager Class with improved error handling and performance
class I18nManager {
  private static instance: I18nManager
  private currentLanguage: Language = 'hi'
  private translations: Record<Language, Translations>
  private listeners: Set<() => void> = new Set()

  private constructor() {
    this.translations = {
      hi: hindiTranslations,
      en: englishTranslations
    }
    
    // Load saved language preference (only after hydration)
    // This will be handled in the component level to avoid hydration issues
  }

  static getInstance(): I18nManager {
    if (!I18nManager.instance) {
      I18nManager.instance = new I18nManager()
    }
    return I18nManager.instance
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage
  }

  setLanguage(language: Language): void {
    if (this.currentLanguage !== language) {
      this.currentLanguage = language
      
      // Save to localStorage (only if available)
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem('krishimitra_language', language)
        } catch (error) {
          console.warn('Failed to save language preference:', error)
        }
      }
      
      // Notify listeners
      this.listeners.forEach(listener => listener())
    }
  }

  // Method to initialize language from localStorage after hydration
  initializeLanguage(): void {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        const savedLanguage = localStorage.getItem('krishimitra_language') as Language
        if (savedLanguage && ['hi', 'en'].includes(savedLanguage)) {
          this.currentLanguage = savedLanguage
          this.listeners.forEach(listener => listener())
        }
      } catch (error) {
        console.warn('Failed to load language preference:', error)
      }
    }
  }

  toggleLanguage(): void {
    this.setLanguage(this.currentLanguage === 'hi' ? 'en' : 'hi')
  }

  translate(key: string, fallback?: string): string {
    try {
      const keys = key.split('.')
      let current: any = this.translations[this.currentLanguage]

      for (const k of keys) {
        if (current && typeof current === 'object' && k in current) {
          current = current[k]
        } else {
          // Try English as fallback
          current = this.translations.en
          for (const fallbackKey of keys) {
            if (current && typeof current === 'object' && fallbackKey in current) {
              current = current[fallbackKey]
            } else {
              return fallback || key
            }
          }
          break
        }
      }

      return typeof current === 'string' ? current : fallback || key
    } catch (error) {
      console.warn('Translation error:', error)
      return fallback || key
    }
  }

  t = (key: string, fallback?: string): string => {
    return this.translate(key, fallback)
  }

  // Subscribe to language changes
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  // Formatting utilities
  formatNumber(num: number): string {
    try {
      const locale = this.currentLanguage === 'hi' ? 'hi-IN' : 'en-IN'
      return new Intl.NumberFormat(locale).format(num)
    } catch (error) {
      return num.toString()
    }
  }

  formatCurrency(amount: number): string {
    try {
      const locale = this.currentLanguage === 'hi' ? 'hi-IN' : 'en-IN'
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'INR'
      }).format(amount)
    } catch (error) {
      return `₹${amount}`
    }
  }

  formatDate(date: Date): string {
    try {
      const locale = this.currentLanguage === 'hi' ? 'hi-IN' : 'en-IN'
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(date)
    } catch (error) {
      return date.toLocaleDateString()
    }
  }

  formatTime(date: Date): string {
    try {
      const locale = this.currentLanguage === 'hi' ? 'hi-IN' : 'en-IN'
      return new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit'
      }).format(date)
    } catch (error) {
      return date.toLocaleTimeString()
    }
  }
}

// React Hook for using translations
export function useTranslation() {
  const [, forceUpdate] = useState({})
  const [isHydrated, setIsHydrated] = useState(false)
  const i18n = useMemo(() => I18nManager.getInstance(), [])

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (isHydrated) {
      i18n.initializeLanguage()
    }
  }, [i18n, isHydrated])

  useEffect(() => {
    const unsubscribe = i18n.subscribe(() => {
      forceUpdate({})
    })
    return unsubscribe
  }, [i18n])

  const t = useCallback((key: string, fallback?: string) => {
    return i18n.translate(key, fallback)
  }, [i18n])

  const toggleLanguage = useCallback(() => {
    i18n.toggleLanguage()
  }, [i18n])

  const setLanguage = useCallback((language: Language) => {
    i18n.setLanguage(language)
  }, [i18n])

  return {
    t,
    language: i18n.getCurrentLanguage(),
    toggleLanguage,
    setLanguage,
    formatNumber: i18n.formatNumber.bind(i18n),
    formatCurrency: i18n.formatCurrency.bind(i18n),
    formatDate: i18n.formatDate.bind(i18n),
    formatTime: i18n.formatTime.bind(i18n)
  }
}

// Export singleton instance
export const i18n = I18nManager.getInstance()

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Sprout, 
  Smartphone, 
  MapPin, 
  TrendingUp, 
  Settings, 
  Globe, 
  Sun, 
  Moon,
  ChevronDown,
  User,
  Phone,
  CheckCircle,
  AlertCircle,
  Loader2,
  Building2
} from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useTheme } from '@/contexts/ThemeContext'
import VoiceAssistant from '@/components/VoiceAssistant'
import Navbar from '@/components/Navbar'

interface LocationData {
  latitude: number
  longitude: number
  city?: string
  state?: string
}

interface FormErrors {
  name?: string
  mobile?: string
  location?: string
}

export default function HomePage() {
  const { t, language, toggleLanguage } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [location, setLocation] = useState<LocationData | null>(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [currentFarmerImage, setCurrentFarmerImage] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const router = useRouter()

  // Real farming images from India
  const farmingImages = [
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=400&fit=crop",
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=400&fit=crop"
  ]

  // Rotate farming images every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFarmerImage((prev) => (prev + 1) % farmingImages.length)
    }, 15000)
    return () => clearInterval(interval)
  }, [])

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Load saved user data on component mount (only after hydration)
  useEffect(() => {
    if (!isHydrated) return
    
    try {
      const savedUser = localStorage.getItem('krishimitra_user')
      if (savedUser) {
        const userData = JSON.parse(savedUser)
        // Check if user data is valid and recent (within 24 hours)
        const loginTime = new Date(userData.loginTime)
        const now = new Date()
        const hoursDiff = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60)
        
        if (hoursDiff < 24) {
          // Only redirect if login is recent
          router.push('/dashboard')
        } else {
          // Clear expired user data
          localStorage.removeItem('krishimitra_user')
        }
      }
    } catch (error) {
      console.error('Failed to load saved user data:', error)
      localStorage.removeItem('krishimitra_user')
    }
  }, [router, isHydrated])

  // Change farmer image every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFarmerImage((prev) => (prev + 1) % farmingImages.length)
    }, 30000)
    return () => clearInterval(interval)
  }, [farmingImages.length])

  const requestLocation = async () => {
    setLocationLoading(true)
    setErrors(prev => ({ ...prev, location: undefined }))
    
    try {
      // Check if geolocation is supported
      if (!navigator.geolocation) {
        // Fallback to IP-based location
        await getLocationFromIP()
        return
      }

      // Request permission first
      const permission = await navigator.permissions.query({name: 'geolocation'})
      
      if (permission.state === 'denied') {
        // Use IP-based location as fallback
        await getLocationFromIP()
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ latitude, longitude })
          
          // Reverse geocoding to get city/state
          try {
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            )
            if (response.ok) {
              const data = await response.json()
              setLocation({
                latitude,
                longitude,
                city: data.city || data.locality || 'Unknown City',
                state: data.principalSubdivision || data.region || 'Unknown State'
              })
            }
          } catch (error) {
            console.log('Reverse geocoding failed:', error)
          }
          
          setLocationLoading(false)
        },
        async (error) => {
          console.error('Geolocation error:', error)
          // Fallback to IP-based location
          await getLocationFromIP()
        },
        { 
          enableHighAccuracy: false, 
          timeout: 15000, 
          maximumAge: 300000 
        }
      )
    } catch (error) {
      console.error('Location error:', error)
      await getLocationFromIP()
    }
  }

  const getLocationFromIP = async () => {
    try {
      // Try multiple IP geolocation services
      const services = [
        'https://ipapi.co/json/',
        'https://api.ipify.org?format=json',
        'https://ipinfo.io/json'
      ]
      
      for (const service of services) {
        try {
          const response = await fetch(service)
          if (response.ok) {
            const data = await response.json()
            
            if (service.includes('ipapi.co')) {
              setLocation({
                latitude: data.latitude || 28.6139, // Default to Delhi
                longitude: data.longitude || 77.2090,
                city: data.city || 'Delhi',
                state: data.region || 'Delhi'
              })
              setLocationLoading(false)
              return
            }
          }
        } catch (err) {
          console.log(`Service ${service} failed:`, err)
          continue
        }
      }
      
      // Ultimate fallback - use default location (Delhi, India)
      setLocation({
        latitude: 28.6139,
        longitude: 77.2090,
        city: 'Delhi',
        state: 'Delhi'
      })
      setLocationLoading(false)
      
    } catch (error) {
      console.error('IP location failed:', error)
      // Set default location
      setLocation({
        latitude: 28.6139,
        longitude: 77.2090,
        city: 'Delhi',
        state: 'Delhi'
      })
      setLocationLoading(false)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!name.trim()) {
      newErrors.name = language === 'hi' ? 'नाम आवश्यक है' : 'Name is required'
    } else if (name.trim().length < 2) {
      newErrors.name = language === 'hi' ? 'नाम कम से कम 2 अक्षर का होना चाहिए' : 'Name must be at least 2 characters'
    }
    
    if (!mobile.trim()) {
      newErrors.mobile = language === 'hi' ? 'मोबाइल नंबर आवश्यक है' : 'Mobile number is required'
    } else if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      newErrors.mobile = language === 'hi' ? 'कृपया एक वैध 10 अंकों का मोबाइल नंबर दर्ज करें' : 'Please enter a valid 10-digit mobile number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsLoading(true)
    
    try {
      // Create user data object (simplified - no Firebase/OTP)
      const userData = {
        name: name.trim(),
        mobile: mobile.trim(),
      }
      
      // Save user data to localStorage (only after hydration)
      if (isHydrated && typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('krishimitra_user', JSON.stringify(userData))
      }
      
      // Simulate a brief loading period for better UX
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Navigate to dashboard
      router.push('/dashboard')
    } catch (error) {
      console.error('Login error:', error)
      setIsLoading(false)
    }
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900' 
        : 'bg-gradient-to-br from-green-50 via-white to-green-50'
    }`} style={{
      backgroundImage: theme === 'light' ? `
        radial-gradient(circle at 20% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(5, 150, 105, 0.1) 0%, transparent 50%)
      ` : 'none'
    }}>
      <Navbar showDashboardButton={false} />

      {/* Settings Panel */}
      {showSettings && (
        <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center`}>
          <div className={`max-w-lg w-full mx-4 p-6 rounded-2xl shadow-2xl border-4 ${
            theme === 'dark' 
              ? 'bg-slate-800 border-green-500' 
              : 'bg-white border-green-500'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>⚙️ Settings</h3>
              <button 
                onClick={() => setShowSettings(false)}
                className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-green-100'}`}
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className={`p-4 rounded-lg border-2 ${
                theme === 'dark' ? 'border-green-400 bg-slate-700' : 'border-green-400 bg-green-50'
              }`}>
                <h4 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🎨 Theme Settings</h4>
                <div className="space-y-3">
                  <button
                    onClick={toggleTheme}
                    className={`w-full p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                      theme === 'dark' 
                        ? 'border-green-400 bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700' 
                        : 'border-green-500 bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                    }`}
                  >
                    {theme === 'dark' ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="p-2 rounded-lg bg-green-100 border-2 border-green-300 hover:bg-green-200 transition-all">
                      <div className="w-full h-4 bg-gradient-to-r from-green-400 to-green-600 rounded"></div>
                      <p className="text-xs mt-1 text-green-700">Green</p>
                    </button>
                    <button className="p-2 rounded-lg bg-blue-100 border-2 border-blue-300 hover:bg-blue-200 transition-all">
                      <div className="w-full h-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                      <p className="text-xs mt-1 text-blue-700">Blue</p>
                    </button>
                    <button className="p-2 rounded-lg bg-purple-100 border-2 border-purple-300 hover:bg-purple-200 transition-all">
                      <div className="w-full h-4 bg-gradient-to-r from-purple-400 to-purple-600 rounded"></div>
                      <p className="text-xs mt-1 text-purple-700">Purple</p>
                    </button>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${
                theme === 'dark' ? 'border-green-400 bg-slate-700' : 'border-green-400 bg-green-50'
              }`}>
                <h4 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🌐 Language Settings</h4>
                <div className="space-y-3">
                  <button
                    onClick={toggleLanguage}
                    className={`w-full p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                      theme === 'dark' 
                        ? 'border-green-400 bg-gradient-to-r from-emerald-600 to-green-600 text-white hover:from-emerald-700 hover:to-green-700' 
                        : 'border-green-500 bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:from-emerald-600 hover:to-green-600'
                    }`}
                  >
                    {language === 'hi' ? '🇺🇸 Switch to English' : '🇮🇳 हिंदी में बदलें'}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${language === 'hi' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-gray-100 border-gray-300 text-gray-600'}`}>
                      <span className="text-lg">🇮🇳</span>
                      <p className="text-xs mt-1">हिंदी</p>
                    </button>
                    <button className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${language === 'en' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-gray-100 border-gray-300 text-gray-600'}`}>
                      <span className="text-lg">🇺🇸</span>
                      <p className="text-xs mt-1">English</p>
                    </button>
                  </div>
                  <select className={`w-full p-3 rounded-lg border-2 transition-all ${
                    theme === 'dark' 
                      ? 'border-green-400 bg-slate-600 text-green-400 hover:bg-slate-500' 
                      : 'border-green-500 bg-green-100 text-green-700 hover:bg-green-200'
                  }`}>
                    <option value="auto">🌍 Auto-detect Region</option>
                    <option value="in">🇮🇳 India</option>
                    <option value="us">🇺🇸 United States</option>
                  </select>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${
                theme === 'dark' ? 'border-green-400 bg-slate-700' : 'border-green-400 bg-green-50'
              }`}>
                <h4 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🔔 Notifications</h4>
                <div className="space-y-3">
                  <label className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:scale-105 cursor-pointer ${
                    theme === 'dark' ? 'border-green-400 bg-slate-600 hover:bg-slate-500' : 'border-green-300 bg-green-50 hover:bg-green-100'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">🌤️</span>
                      <div>
                        <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Weather Alerts</span>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Rain, storm & temperature alerts</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded border-green-500 focus:ring-green-500" />
                  </label>
                  <label className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:scale-105 cursor-pointer ${
                    theme === 'dark' ? 'border-green-400 bg-slate-600 hover:bg-slate-500' : 'border-green-300 bg-green-50 hover:bg-green-100'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">💰</span>
                      <div>
                        <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Market Price Updates</span>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Daily crop prices & trends</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded border-green-500 focus:ring-green-500" />
                  </label>
                  <label className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:scale-105 cursor-pointer ${
                    theme === 'dark' ? 'border-green-400 bg-slate-600 hover:bg-slate-500' : 'border-green-300 bg-green-50 hover:bg-green-100'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">🌾</span>
                      <div>
                        <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Crop Advisory</span>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Planting & harvesting tips</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded border-green-500 focus:ring-green-500" />
                  </label>
                  <label className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all hover:scale-105 cursor-pointer ${
                    theme === 'dark' ? 'border-green-400 bg-slate-600 hover:bg-slate-500' : 'border-green-300 bg-green-50 hover:bg-green-100'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">🐛</span>
                      <div>
                        <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Pest Alerts</span>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Disease & pest warnings</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 text-green-600 rounded border-green-500 focus:ring-green-500" />
                  </label>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${
                theme === 'dark' ? 'border-green-400 bg-slate-700' : 'border-green-400 bg-green-50'
              }`}>
                <h4 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🎛️ Customization</h4>
                <div className="space-y-3">
                  <div>
                    <label className={`block text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>📱 Dashboard Layout</label>
                    <select className={`w-full p-2 rounded border-2 ${
                      theme === 'dark' 
                        ? 'border-green-400 bg-slate-600 text-green-400' 
                        : 'border-green-500 bg-green-100 text-green-700'
                    }`}>
                      <option value="grid">🔲 Grid View</option>
                      <option value="list">📋 List View</option>
                      <option value="compact">📱 Compact View</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>🎨 Accent Color</label>
                    <div className="flex space-x-2">
                      <button className="w-8 h-8 rounded-full bg-green-500 border-2 border-white"></button>
                      <button className="w-8 h-8 rounded-full bg-blue-500 border-2 border-gray-300"></button>
                      <button className="w-8 h-8 rounded-full bg-purple-500 border-2 border-gray-300"></button>
                      <button className="w-8 h-8 rounded-full bg-orange-500 border-2 border-gray-300"></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Voice Assistant */}
      <VoiceAssistant 
        isOpen={showVoiceAssistant} 
        onClose={() => setShowVoiceAssistant(false)} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Welcome Content */}
          <div className="space-y-8">
            <div>
              <h2 className={`text-4xl font-bold mb-4 ${
                theme === 'dark' ? 'text-green-400' : 'text-green-700'
              }`}>
                {t('auth.welcome')}
              </h2>
              <p className={`text-xl mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {language === 'hi' 
                  ? 'व्यक्तिगत फसल सिफारिशें, कीट पहचान, मौसम अलर्ट और बाजार भाव - सब एक जगह।'
                  : 'Get personalized crop recommendations, pest detection, weather alerts, and market prices - all in one place.'
                }
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className={`flex items-center space-x-3 p-3 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                theme === 'dark' ? 'bg-slate-800 border-green-400' : 'bg-green-50 border-green-500'
              }`}>
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-lg shadow-lg">
                  <Sprout className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>{t('nav.cropAdvisory')}</h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-green-600'}`}>
                    {language === 'hi' ? 'स्मार्ट सिफारिशें' : 'Smart recommendations'}
                  </p>
                </div>
              </div>

              <div className={`flex items-center space-x-3 p-3 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                theme === 'dark' ? 'bg-slate-800 border-green-400' : 'bg-green-50 border-green-500'
              }`}>
                <div className="bg-gradient-to-r from-green-600 to-emerald-700 p-3 rounded-lg shadow-lg">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>{t('nav.pestDetector')}</h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-green-600'}`}>
                    {language === 'hi' ? 'AI-संचालित विश्लेषण' : 'AI-powered analysis'}
                  </p>
                </div>
              </div>

              <div className={`flex items-center space-x-3 p-3 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                theme === 'dark' ? 'bg-slate-800 border-green-400' : 'bg-green-50 border-green-500'
              }`}>
                <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-3 rounded-lg shadow-lg">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>{t('weather.alerts')}</h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-green-600'}`}>
                    {language === 'hi' ? 'स्थान-आधारित अपडेट' : 'Location-based updates'}
                  </p>
                </div>
              </div>

              <div className={`flex items-center space-x-3 p-3 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                theme === 'dark' ? 'bg-slate-800 border-green-400' : 'bg-green-50 border-green-500'
              }`}>
                <div className="bg-gradient-to-r from-green-700 to-emerald-800 p-3 rounded-lg shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>{t('nav.marketPrices')}</h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-green-600'}`}>
                    {language === 'hi' ? 'लाइव मंडी भाव' : 'Live market rates'}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className={`rounded-2xl shadow-2xl p-6 border-2 transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-slate-800 border-green-500' 
              : 'bg-white border-green-500'
          }`}>
            <div className="text-center mb-8">
              <h3 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('auth.welcome')}
              </h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('auth.enterDetails')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('auth.fullName')}
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors(prev => ({ ...prev, name: undefined }))
                  }}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 ${
                    errors.name 
                      ? 'border-red-500 focus:ring-red-500' 
                      : theme === 'dark' 
                        ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400' 
                        : 'border-gray-300 bg-white text-gray-900'
                  }`}
                  placeholder={language === 'hi' ? 'अपना पूरा नाम दर्ज करें' : 'Enter your full name'}
                  required
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="mobile" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('auth.mobileNumber')}
                </label>
                <input
                  type="tel"
                  id="mobile"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                    if (errors.mobile) setErrors(prev => ({ ...prev, mobile: undefined }))
                  }}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 ${
                    errors.mobile 
                      ? 'border-red-500 focus:ring-red-500' 
                      : theme === 'dark' 
                        ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400' 
                        : 'border-gray-300 bg-white text-gray-900'
                  }`}
                  placeholder={language === 'hi' ? '10 अंकों का मोबाइल नंबर' : 'Enter 10-digit mobile number'}
                  required
                />
                {errors.mobile && (
                  <p className="mt-1 text-sm text-red-600">{errors.mobile}</p>
                )}
              </div>


              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {t('auth.locationAccess')}
                  </span>
                  {location && (
                    <span className="text-sm text-primary-600 font-medium">
                      ✓ {t('auth.locationEnabled')}
                    </span>
                  )}
                </div>
                
                {!location ? (
                  <button
                    type="button"
                    onClick={requestLocation}
                    disabled={locationLoading}
                    className="w-full flex items-center justify-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50"
                  >
                    <MapPin className="h-5 w-5" />
                    <span>
                      {locationLoading ? t('common.loading') : t('auth.enableLocation')}
                    </span>
                  </button>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2 text-green-700">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">
                        {language === 'hi' ? 'स्थान: ' : 'Location: '}
                        {location.city ? `${location.city}, ${location.state}` : 
                         (language === 'hi' ? 'निर्देशांक कैप्चर किए गए' : 'Coordinates captured')}
                      </span>
                    </div>
                  </div>
                )}
                
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !location || !name.trim() || !mobile.trim()}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? t('auth.signingIn') : t('auth.startJourney')}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                {t('auth.termsAgreement')}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Voice Assistant */}
      <VoiceAssistant 
        isOpen={showVoiceAssistant} 
        onClose={() => setShowVoiceAssistant(false)} 
      />
    </div>
  )
}

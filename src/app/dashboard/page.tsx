'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VoiceAssistant from '@/components/VoiceAssistant'
import { getWeatherData } from '@/lib/weather'
import { 
  MessageCircle, 
  X, 
  User, 
  MapPin, 
  Calendar, 
  Droplets, 
  ThermometerSun, 
  TrendingUp, 
  Bell, 
  Activity, 
  Sprout, 
  LogOut,
  Menu,
  Home,
  BarChart3,
  Settings,
  HelpCircle,
  Building2,
  IndianRupee,
  FileText,
  ExternalLink,
  DollarSign,
  Shield,
  ChevronRight,
  Lightbulb
} from 'lucide-react'

interface WeatherData {
  location: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  forecast: {
    day: string
    temp: number
    condition: string
  }[]
}

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentCropImage, setCurrentCropImage] = useState(0)
  const [currentWeatherImage, setCurrentWeatherImage] = useState(0)
  const [currentFarmerImage, setCurrentFarmerImage] = useState(0)
  const router = useRouter()

  // Image arrays for rotation
  const cropImages = [
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&h=200&fit=crop",
    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&h=200&fit=crop",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=200&fit=crop",
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=200&fit=crop",
    "https://images.unsplash.com/photo-1592982124020-833a9c0c8e8a?w=800&h=200&fit=crop"
  ]

  const weatherImages = [
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=100&h=100&fit=crop", 
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=100&h=100&fit=crop"
  ]

  const farmerImages = [
    "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=100&h=100&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=100&h=100&fit=crop&crop=face"
  ]

  // Navigation items
  const navigationItems = [
    { name: 'Dashboard', icon: Home, href: '/dashboard' },
    { name: 'My Profile', icon: User, href: '/profile' },
    { name: 'Market Prices', icon: DollarSign, href: '/market-prices' },
    { name: 'Weather', icon: Activity, href: '/weather' },
    { name: 'Crop Advisory', icon: Sprout, href: '/crop-advisory' },
    { name: 'Disease Detection', icon: Shield, href: '/disease-detection' },
    { name: 'Pesticide Guide', icon: HelpCircle, href: '/pesticide-guide' },
    { name: 'AI Assistant', icon: MessageCircle, href: '/assistant' },
    { name: 'Settings', icon: Settings, href: '/settings' }
  ]

  // Quick actions
  const quickActions = [
    {
      title: 'Check Weather',
      description: 'Get current weather and forecast for your location',
      icon: Activity,
      href: '/weather'
    },
    {
      title: 'Market Prices',
      description: 'View latest crop prices and market trends',
      icon: DollarSign,
      href: '/market-prices'
    },
    {
      title: 'Crop Advisory',
      description: 'Get personalized farming advice and tips',
      icon: Sprout,
      href: '/crop-advisory'
    },
    {
      title: 'Disease Detection',
      description: 'Upload crop images to detect diseases',
      icon: Shield,
      href: '/disease-detection'
    },
    {
      title: 'Pesticide & Medical Info (1000+)',
      description: 'Safe pesticide usage and comprehensive medical info',
      icon: HelpCircle,
      href: '/pesticide-medical'
    },
    {
      title: 'AI Assistant',
      description: 'Chat with our farming AI assistant',
      icon: MessageCircle,
      href: '/assistant'
    }
  ]

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Load weather data
    const loadWeatherData = async () => {
      try {
        const weatherData = await getWeatherData(parsedUser.location?.latitude, parsedUser.location?.longitude)
        setWeather(weatherData)
      } catch (error) {
        console.error('Failed to load weather data:', error)
      }
    }

    loadWeatherData()
  }, [router])

  // Image rotation effects
  useEffect(() => {
    const cropInterval = setInterval(() => {
      setCurrentCropImage((prev) => (prev + 1) % cropImages.length)
    }, 8000)

    const weatherInterval = setInterval(() => {
      setCurrentWeatherImage((prev) => (prev + 1) % weatherImages.length)
    }, 10000)

    const farmerInterval = setInterval(() => {
      setCurrentFarmerImage((prev) => (prev + 1) % farmerImages.length)
    }, 12000)

    return () => {
      clearInterval(cropInterval)
      clearInterval(weatherInterval)
      clearInterval(farmerInterval)
    }
  }, [cropImages.length, weatherImages.length, farmerImages.length])

  const handleNavigation = (href: string) => {
    router.push(href)
  }

  const handleLogout = () => {
    localStorage.removeItem('krishimitra_user')
    router.push('/')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium text-white">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50" style={{
      backgroundImage: `
        radial-gradient(circle at 20% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(5, 150, 105, 0.1) 0%, transparent 50%)
      `
    }}>
      <Navbar />

      {/* Voice Assistant Button - Fixed Position */}
      <button
        onClick={() => setShowVoiceAssistant(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse"
        title="Voice Assistant - Agricultural Assistant"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Voice Assistant */}
      {showVoiceAssistant && (
        <VoiceAssistant 
          isOpen={showVoiceAssistant}
          onClose={() => setShowVoiceAssistant(false)} 
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-gradient-to-b from-green-600 via-green-700 to-green-800 shadow-2xl transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-green-500">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <Sprout className="h-6 w-6 text-green-600" />
              </div>
              <h1 className="text-xl font-bold text-white">KrishiMitra</h1>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white hover:text-green-200 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>


          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className="w-full flex items-center justify-between p-4 rounded-xl text-left transition-all duration-200 group hover:bg-green-600 hover:shadow-md border-2 border-transparent hover:border-green-400"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-green-500 group-hover:bg-green-400 rounded-lg transition-colors duration-200">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-medium text-white group-hover:text-green-50 transition-colors duration-200">
                    {item.name}
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-green-300 group-hover:text-white transition-colors duration-200" />
              </button>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="p-6 border-t border-green-500">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-3 p-4 bg-red-600 hover:bg-red-700 rounded-xl transition-colors duration-200 group"
            >
              <LogOut className="h-5 w-5 text-white" />
              <span className="font-medium text-white">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-80">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
            <div className="w-6 h-6"></div>
          </div>
        </div>

        {/* Dashboard content */}
        <main className="p-4 sm:p-6 lg:p-8 xl:p-12 2xl:p-16 max-w-[1920px] mx-auto">
          
          {/* Crop Images Box */}
          <div className="mb-6">
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-bold text-lg">Featured Crops</h3>
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
              <div className="h-32 rounded-lg overflow-hidden">
                <img 
                  src={cropImages[currentCropImage]}
                  alt="Crop Field" 
                  className="w-full h-full object-cover transition-opacity duration-1000"
                />
              </div>
            </div>
          </div>

          {/* Weather Widget */}
          <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-xl p-6 mb-6 border-4 border-blue-400 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                  <a href="/disease-detection">
                    <img 
                      src={weatherImages[currentWeatherImage]}
                      alt="Weather" 
                      className="w-full h-full object-cover transition-opacity duration-1000"
                    />
                  </a>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Weather</h3>
                  <p className="text-blue-100">{weather?.location || user?.location?.city || 'Loading...'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{weather?.temperature || '25'}°C</p>
                <p className="text-blue-100">{weather?.condition || 'Sunny'}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {quickActions.map((action, index) => (
              <button
                key={action.title}
                onClick={() => router.push(action.href)}
                className="bg-white hover:bg-green-50 border-4 border-green-300 hover:border-green-500 p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-green-600 group-hover:bg-green-700 rounded-lg transition-colors duration-200">
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-green-800 group-hover:text-green-900 transition-colors duration-200">
                      {action.title}
                    </h3>
                  </div>
                </div>
                <p className="text-green-600 text-sm text-left leading-relaxed">
                  {action.description}
                </p>
              </button>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border-4 border-green-300 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Today's Tips</p>
                  <p className="text-2xl font-bold text-green-800">3</p>
                </div>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-green-300 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Crop Health</p>
                  <p className="text-2xl font-bold text-green-700">Good</p>
                </div>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-green-300 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Alerts</p>
                  <p className="text-2xl font-bold text-orange-600">2</p>
                </div>
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Bell className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-green-300 p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Farm Size</p>
                  <p className="text-2xl font-bold text-green-800">{user?.farmSize || '5'} acres</p>
                </div>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Sprout className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Government Schemes Section */}
          <div className="bg-white border-4 border-blue-300 rounded-xl p-6 shadow-lg mb-8">
            <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
              <Building2 className="h-6 w-6 mr-2" />
              सरकारी योजनाएं / Government Schemes (200+)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <IndianRupee className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-blue-800">PM-KISAN</h4>
                </div>
                <p className="text-sm text-blue-600 mb-2">₹6,000 प्रति वर्ष आय सहायता</p>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Active</span>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-blue-800">Fasal Bima</h4>
                </div>
                <p className="text-sm text-blue-600 mb-2">फसल बीमा योजना</p>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Active</span>
              </div>
            </div>
            
            <button
              onClick={() => router.push('/government-schemes')}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Building2 className="h-5 w-5" />
              <span>सभी योजनाएं देखें / View All Schemes</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>

          {/* Farming Guidance Section */}
          <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-4 border-green-300 rounded-xl p-6 shadow-lg mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
              <Lightbulb className="h-6 w-6 mr-2" />
              कृषि मार्गदर्शन / Farming Guidance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-200 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-green-800">Monthly Calendar</h4>
                </div>
                <p className="text-sm text-green-600 mb-2">Best crops for each month</p>
                <span className="px-2 py-1 bg-green-200 text-green-800 text-xs rounded-full">Updated</span>
              </div>
              
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-200 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-orange-800">Profit Analysis</h4>
                </div>
                <p className="text-sm text-orange-600 mb-2">High profit crop recommendations</p>
                <span className="px-2 py-1 bg-orange-200 text-orange-800 text-xs rounded-full">Live</span>
              </div>

              <div className="bg-gradient-to-r from-blue-100 to-cyan-100 border-2 border-blue-200 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <Sprout className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-blue-800">Seasonal Guide</h4>
                </div>
                <p className="text-sm text-blue-600 mb-2">Season-wise farming tips</p>
                <span className="px-2 py-1 bg-blue-200 text-blue-800 text-xs rounded-full">Active</span>
              </div>
            </div>
            
            <button
              onClick={() => router.push('/farming-guidance')}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Lightbulb className="h-5 w-5" />
              <span>संपूर्ण मार्गदर्शन देखें / Complete Farming Guide</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border-4 border-green-300 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
              <Activity className="h-6 w-6 mr-2" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { 
                  icon: '🌱', 
                  text: 'Received crop advisory for wheat',
                  time: '2 hours ago',
                  color: 'hover:bg-green-50'
                },
                { 
                  icon: '📸', 
                  text: 'Detected pest in tomato',
                  time: '5 hours ago',
                  color: 'hover:bg-green-50'
                },
                { 
                  icon: '💰', 
                  text: 'Checked market prices',
                  time: '1 day ago',
                  color: 'hover:bg-green-50'
                }
              ].map((activity, index) => (
                <div key={index} className={`bg-green-50 border-2 border-green-200 ${activity.color} p-4 rounded-lg flex items-center justify-between transition-colors duration-200 cursor-pointer`}>
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">{activity.icon}</span>
                    <div>
                      <p className="text-base font-medium text-green-800">{activity.text}</p>
                      <p className="text-sm text-green-600">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}

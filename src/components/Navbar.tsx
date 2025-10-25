'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Sprout, 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Globe,
  Calculator,
  Camera,
  TrendingUp,
  Shield,
  Cloud,
  MessageCircle,
  FileText,
  Stethoscope
} from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useTheme } from '@/contexts/ThemeContext'

interface NavbarProps {
  showDashboardButton?: boolean
}

export default function Navbar({ showDashboardButton = true }: NavbarProps) {
  const { t, language, toggleLanguage } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [showDashboard, setShowDashboard] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [currentFarmerImage, setCurrentFarmerImage] = useState(0)
  const router = useRouter()

  // Real farmer images from India
  const farmerImages = [
"https://static.vecteezy.com/system/resources/previews/011/514/860/original/flowers-pot-and-plant-pot-illustration-design-green-tree-on-pot-logo-design-free-vector.jpg"
  ]

  // Change farmer image every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFarmerImage((prev) => (prev + 1) % farmerImages.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [farmerImages.length])

  const dashboardOptions = [
    { 
      name: 'Crop Advisory', 
      icon: Sprout, 
      href: '/crop-advisory', 
      color: 'text-emerald-600',
      description: 'Get personalized crop recommendations'
    },
    { 
      name: 'Fertilizer Calculator', 
      icon: Calculator, 
      href: '/fertilizer-calculator', 
      color: 'text-orange-600',
      description: 'Calculate fertilizer requirements'
    },
    { 
      name: 'Pesticide & Medical Info', 
      icon: Shield, 
      href: '/pesticide-medical', 
      color: 'text-red-600',
      description: 'Access pesticide and medical information'
    },
    { 
      name: 'Pest Detector', 
      icon: Camera, 
      href: '/pest-detector', 
      color: 'text-orange-600',
      description: 'AI-powered pest identification'
    },
    { 
      name: 'Weather', 
      icon: Cloud, 
      href: '/weather', 
      color: 'text-blue-600',
      description: 'Real-time weather updates'
    },
    { 
      name: 'Market Prices', 
      icon: TrendingUp, 
      href: '/market-prices', 
      color: 'text-green-600',
      description: 'Live mandi rates'
    },
    { 
      name: 'AI Assistant', 
      icon: MessageCircle, 
      href: '/assistant', 
      color: 'text-purple-600',
      description: 'Voice & chat support'
    },
    { 
      name: 'Gov Schemes', 
      icon: FileText, 
      href: '/schemes', 
      color: 'text-indigo-600',
      description: 'Government farming schemes'
    },
    { 
      name: 'Medical Query', 
      icon: Stethoscope, 
      href: '/medical-query', 
      color: 'text-pink-600',
      description: 'Pesticide & medicine store locations'
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem('krishimitra_user')
    router.push('/')
  }

  const handleNavigation = (href: string) => {
    setShowDashboard(false)
    router.push(href)
  }

  return (
    <>
      <header className={`relative shadow-lg border-b-4 overflow-hidden ${
        theme === 'dark' ? 'bg-slate-800 border-purple-500' : 'bg-white border-blue-500'
      }`}>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo with Farmer Image - Left Side */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="bg-gradient-to-r from-orange-500 via-green-500 to-blue-500 p-1 rounded-xl shadow-lg animate-pulse">
                  <img 
                    src={farmerImages[currentFarmerImage]} 
                    alt="Indian Farmer" 
                    className="w-12 h-12 rounded-lg object-cover transition-opacity duration-1000"
                  />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-bounce"></div>
              </div>
              {/* Farmer Images Box */}
              <div className="hidden lg:block ml-4">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 p-2 rounded-lg shadow-md">
                  <div className="flex space-x-2">
                    {farmerImages.slice(0, 3).map((img, index) => (
                      <img 
                        key={index}
                        src={img} 
                        alt={`Farmer ${index + 1}`}
                        className="w-8 h-8 rounded-full object-cover border-2 border-white"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-white mt-1 text-center">Real Farmers</p>
                </div>
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-indigo-700'
                }`}>KrishiMitra</h1>
                <p className={`text-sm ${theme === 'dark' ? 'text-pink-300' : 'text-purple-600'}`}>{t('auth.subtitle')}</p>
              </div>
            </div>

            {/* Navigation Options - Right Side */}
            <div className="flex items-center space-x-3">

              {/* Profile Button */}
              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                    theme === 'dark' 
                      ? 'border-green-400 bg-slate-700 hover:bg-slate-600 text-green-400' 
                      : 'border-green-500 bg-green-50 hover:bg-green-100 text-green-700'
                  }`}
                  title="Profile"
                >
                  <User className="h-5 w-5" />
                </button>

                {/* Profile Dropdown */}
                {showProfile && (
                  <div className={`absolute right-0 top-full mt-2 w-64 rounded-xl shadow-2xl border-2 z-[9999] ${
                    theme === 'dark' 
                      ? 'bg-slate-800 border-green-500' 
                      : 'bg-white border-green-500'
                  }`}>
                    <div className="p-4">
                      {/* User Profile Section */}
                      <div className="text-center mb-4">
                        <div className="relative mx-auto mb-3">
                          <div className="bg-gradient-to-r from-orange-500 via-green-500 to-blue-500 p-1 rounded-full shadow-lg">
                            <img 
                              src={farmerImages[currentFarmerImage]} 
                              alt="User Profile" 
                              className="w-16 h-16 rounded-full object-cover"
                            />
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                          किसान भाई
                        </h3>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                          KrishiMitra User
                        </p>
                      </div>
                      
                      {/* Profile Images Grid */}
                      <div className="mb-4">
                        <p className={`text-xs font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                          Choose Profile Image:
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {farmerImages.slice(0, 8).map((img, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentFarmerImage(index)}
                              className={`relative rounded-lg overflow-hidden transition-all duration-200 ${
                                currentFarmerImage === index 
                                  ? 'ring-2 ring-green-500 scale-105' 
                                  : 'hover:scale-105 opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img 
                                src={img} 
                                alt={`Profile ${index + 1}`}
                                className="w-12 h-12 object-cover"
                              />
                              {currentFarmerImage === index && (
                                <div className="absolute inset-0 bg-green-500 bg-opacity-20 flex items-center justify-center">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      <hr className={`my-3 ${theme === 'dark' ? 'border-slate-600' : 'border-gray-200'}`} />
                      
                      {/* Menu Options */}
                      <div className="space-y-1">
                        <button
                          onClick={() => {
                            setShowProfile(false)
                            router.push('/profile')
                          }}
                          className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                            theme === 'dark' 
                              ? 'hover:bg-slate-700 text-white' 
                              : 'hover:bg-green-50 text-gray-800'
                          }`}
                        >
                          <User className="h-4 w-4" />
                          <span>View Profile</span>
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'border-green-400 bg-slate-700 hover:bg-slate-600 text-green-400' 
                    : 'border-green-500 bg-green-50 hover:bg-green-100 text-green-700'
                }`}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'border-green-400 bg-slate-700 hover:bg-slate-600 text-green-400' 
                    : 'border-green-500 bg-green-50 hover:bg-green-100 text-green-700'
                }`}
                title={language === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
              >
                <Globe className="h-4 w-4" />
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
                  {language === 'hi' ? 'हिं' : 'EN'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Click outside to close dropdowns */}
      {(showDashboard || showProfile) && (
        <div 
          className="fixed inset-0 z-[9998]" 
          onClick={() => {
            setShowDashboard(false)
            setShowProfile(false)
          }}
        />
      )}
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit3, 
  Save, 
  X,
  Camera,
  Mail,
  Globe,
  Shield,
  Bell,
  Smartphone,
  Clock,
  Settings,
  ArrowLeft
} from 'lucide-react'
import VoiceAssistant from '@/components/VoiceAssistant'
import Footer from '@/components/Footer'

interface UserData {
  name: string
  mobile: string
  email?: string
  location: {
    latitude: number
    longitude: number
    city?: string
    state?: string
  }
  loginTime: string
  language: string
  profileImage?: string
  farmSize?: string
  cropTypes?: string[]
  experience?: string
}

export default function ProfilePage() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedData, setEditedData] = useState<UserData | null>(null)
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [language, setLanguage] = useState<'en' | 'hi'>('en')
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const userDataString = localStorage.getItem('krishimitra_user')
    if (!userDataString) {
      router.push('/')
      return
    }
    
    const parsedUser = JSON.parse(userDataString)
    setUserData(parsedUser)
    setEditedData(parsedUser)
  }, [router])

  const handleSave = () => {
    if (editedData) {
      localStorage.setItem('krishimitra_user', JSON.stringify(editedData))
      setUserData(editedData)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditedData(userData)
    setIsEditing(false)
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium text-white">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 border-b-4 border-orange-500 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">My Profile</h1>
              <p className="text-blue-100">Manage your account and preferences</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-pink-200" />
            <span className="text-pink-100">Profile Settings</span>
          </div>
        </div>
      </header>

      {/* Voice Assistant Button */}
      <button
        onClick={() => setShowVoiceAssistant(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse"
        title="Voice Assistant - Agricultural Assistant"
      >
        <User className="h-6 w-6" />
      </button>

      {/* Voice Assistant */}
      <VoiceAssistant 
        isOpen={showVoiceAssistant} 
        onClose={() => setShowVoiceAssistant(false)} 
      />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className={`rounded-2xl shadow-2xl p-8 border-4 mb-8 ${
          theme === 'dark' 
            ? 'bg-slate-800 border-green-500' 
            : 'bg-white border-green-500'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
              My Profile
            </h1>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'border-green-400 bg-slate-700 hover:bg-slate-600 text-green-400' 
                    : 'border-green-500 bg-green-50 hover:bg-green-100 text-green-700'
                }`}
              >
                <Edit3 className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-all duration-300"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                    theme === 'dark' 
                      ? 'border-red-400 bg-slate-700 hover:bg-slate-600 text-red-400' 
                      : 'border-red-500 bg-red-50 hover:bg-red-100 text-red-700'
                  }`}
                >
                  <X className="h-4 w-4" />
                  <span>Cancel</span>
                </button>
              </div>
            )}
          </div>

          {/* Profile Picture and Basic Info */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center border-4 border-green-300">
                {userData.profileImage ? (
                  <img 
                    src={userData.profileImage} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-bold text-white">
                    {userData.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-colors duration-300 cursor-pointer">
                  <Camera className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onload = (event) => {
                          const imageUrl = event.target?.result as string
                          setEditedData(prev => prev ? {...prev, profileImage: imageUrl} : null)
                        }
                        reader.readAsDataURL(file)
                      }
                    }}
                  />
                </label>
              )}
            </div>

            <div className="flex-1 text-center md:text-left">
              {isEditing ? (
                <input
                  type="text"
                  value={editedData?.name || ''}
                  onChange={(e) => setEditedData(prev => prev ? {...prev, name: e.target.value} : null)}
                  className={`text-2xl font-bold mb-2 w-full px-3 py-2 rounded-lg border-2 ${
                    theme === 'dark' 
                      ? 'bg-slate-700 border-green-400 text-white' 
                      : 'bg-white border-green-500 text-gray-900'
                  }`}
                />
              ) : (
                <h2 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {userData.name}
                </h2>
              )}
              
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Phone className={`h-4 w-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedData?.mobile || ''}
                      onChange={(e) => setEditedData(prev => prev ? {...prev, mobile: e.target.value} : null)}
                      className={`px-2 py-1 rounded border ${
                        theme === 'dark' 
                          ? 'bg-slate-700 border-green-400 text-white' 
                          : 'bg-white border-green-500 text-gray-900'
                      }`}
                    />
                  ) : (
                    <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      +91 {userData.mobile}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <MapPin className={`h-4 w-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {userData.location?.city}, {userData.location?.state}
                  </span>
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Calendar className={`h-4 w-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    Joined {new Date(userData.loginTime).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Information */}
          <div className={`rounded-2xl shadow-lg p-6 border-4 ${
            theme === 'dark' 
              ? 'bg-slate-800 border-green-500' 
              : 'bg-white border-green-500'
          }`}>
            <h3 className={`text-xl font-bold mb-6 flex items-center ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
              <User className="h-5 w-5 mr-2" />
              Personal Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedData?.email || ''}
                    onChange={(e) => setEditedData(prev => prev ? {...prev, email: e.target.value} : null)}
                    placeholder="Enter your email"
                    className={`w-full px-3 py-2 rounded-lg border-2 ${
                      theme === 'dark' 
                        ? 'bg-slate-700 border-green-400 text-white' 
                        : 'bg-white border-green-500 text-gray-900'
                    }`}
                  />
                ) : (
                  <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {userData.email || 'Not provided'}
                  </p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Farm Size
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedData?.farmSize || ''}
                    onChange={(e) => setEditedData(prev => prev ? {...prev, farmSize: e.target.value} : null)}
                    placeholder="e.g., 5 acres"
                    className={`w-full px-3 py-2 rounded-lg border-2 ${
                      theme === 'dark' 
                        ? 'bg-slate-700 border-green-400 text-white' 
                        : 'bg-white border-green-500 text-gray-900'
                    }`}
                  />
                ) : (
                  <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {userData.farmSize || 'Not specified'}
                  </p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Farming Experience
                </label>
                {isEditing ? (
                  <select
                    value={editedData?.experience || ''}
                    onChange={(e) => setEditedData(prev => prev ? {...prev, experience: e.target.value} : null)}
                    className={`w-full px-3 py-2 rounded-lg border-2 ${
                      theme === 'dark' 
                        ? 'bg-slate-700 border-green-400 text-white' 
                        : 'bg-white border-green-500 text-gray-900'
                    }`}
                  >
                    <option value="">Select experience</option>
                    <option value="beginner">Beginner (0-2 years)</option>
                    <option value="intermediate">Intermediate (3-10 years)</option>
                    <option value="experienced">Experienced (10+ years)</option>
                  </select>
                ) : (
                  <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {userData.experience || 'Not specified'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* App Statistics */}
          <div className={`rounded-2xl shadow-lg p-6 border-4 ${
            theme === 'dark' 
              ? 'bg-slate-800 border-green-500' 
              : 'bg-white border-green-500'
          }`}>
            <h3 className={`text-xl font-bold mb-6 flex items-center ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
              <Shield className="h-5 w-5 mr-2" />
              App Usage Statistics
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      Days Active
                    </p>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Since joining
                    </p>
                  </div>
                </div>
                <span className={`text-2xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                  {Math.ceil((new Date().getTime() - new Date(userData.loginTime).getTime()) / (1000 * 60 * 60 * 24))}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Camera className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      Pest Detections
                    </p>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Images analyzed
                    </p>
                  </div>
                </div>
                <span className={`text-2xl font-bold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                  12
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Bell className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      Alerts Received
                    </p>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Weather & market
                    </p>
                  </div>
                </div>
                <span className={`text-2xl font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>
                  28
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* App Preferences */}
        <div className={`rounded-2xl shadow-lg p-6 border-4 mt-8 ${
          theme === 'dark' 
            ? 'bg-slate-800 border-green-500' 
            : 'bg-white border-green-500'
        }`}>
          <h3 className={`text-xl font-bold mb-6 flex items-center ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
            <Settings className="h-5 w-5 mr-2" />
            App Preferences
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Language
              </h4>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {language === 'hi' ? 'हिंदी' : 'English'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Smartphone className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Theme
              </h4>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Bell className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Notifications
              </h4>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Enabled
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

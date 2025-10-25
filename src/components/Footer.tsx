'use client'

import { useState, useEffect } from 'react'
import { 
  Sprout, 
  Mail, 
  Phone, 
  Youtube, 
  Instagram, 
  Facebook, 
  MessageCircle,
  MapPin,
  Heart,
  Headphones,
  AlertTriangle,
  MessageSquare
} from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import ComplaintFeedback from './ComplaintFeedback'

export default function Footer() {
  const { theme } = useTheme()
  const [showComplaintModal, setShowComplaintModal] = useState(false)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [currentFarmImage, setCurrentFarmImage] = useState(0)

  // Real farming AI-generated images
  const farmingImages = [
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1592982736447-6f2a6b0b4d8b?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center"
  ]

  // Change farming image every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFarmImage((prev) => (prev + 1) % farmingImages.length)
    }, 30000)
    return () => clearInterval(interval)
  }, [farmingImages.length])
  
  return (
    <>
      <ComplaintFeedback 
        isOpen={showComplaintModal} 
        onClose={() => setShowComplaintModal(false)} 
        type="complaint" 
      />
      <ComplaintFeedback 
        isOpen={showFeedbackModal} 
        onClose={() => setShowFeedbackModal(false)} 
        type="feedback" 
      />
    <footer className={`border-t-2 transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-900 border-green-500' 
        : 'bg-green-50 border-green-500'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* About Section with Farming Image */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>KrishiMitra</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-green-600'}`}>Smart Crop Advisory System</p>
              </div>
            </div> 
            
            {/* Farming Image */}
            <div className="mb-4 rounded-lg overflow-hidden shadow-lg">
              <img 
                src={farmingImages[currentFarmImage]}
                alt="Farming AI Generated Image"
                className="w-full h-32 object-cover transition-opacity duration-1000"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center"
                }}
              />
            </div>
            
            <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              AI-powered smart farming assistant designed to empower farmers with modern agricultural technology. 
              Get crop advisory, pest detection, weather alerts, and market prices.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>
                    Helpline: +91 8292011844
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Mail className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    support@krishimitra.com
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    Agricultural Tech Hub, India
                  </p>
                </div>
              </div>
            </div>
            
            {/* Support Buttons */}
            <div className="mt-4 space-y-2">
              <button 
                onClick={() => setShowComplaintModal(true)}
                className={`w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-red-600 border-red-500 text-white hover:bg-red-700' 
                    : 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100'
                }`}
              >
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm font-medium">File Complaint</span>
              </button>
              <button 
                onClick={() => setShowFeedbackModal(true)}
                className={`w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700' 
                    : 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                <span className="text-sm font-medium">Give Feedback</span>
              </button>
            </div>
          </div>

          {/* Social Media Links */}
          <div>
            <h4 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-green-800'}`}>Follow Us</h4>
            <div className="space-y-2">
              <a 
                href="https://youtube.com/@krishimitra" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-center space-x-2 p-2 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-red-600 border-red-500 text-white hover:bg-red-700' 
                    : 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100'
                }`}
              >
                <Youtube className="h-4 w-4" />
                <span className="text-sm font-medium">YouTube</span>
              </a>
              
              <a 
                href="https://instagram.com/krishimitra" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-center space-x-2 p-2 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-pink-600 border-pink-500 text-white hover:bg-pink-700' 
                    : 'bg-pink-50 border-pink-300 text-pink-700 hover:bg-pink-100'
                }`}
              >
                <Instagram className="h-4 w-4" />
                <span className="text-sm font-medium">Instagram</span>
              </a>
              
              <a 
                href="https://facebook.com/krishimitra" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-center space-x-2 p-2 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700' 
                    : 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100'
                }`}
              >
                <Facebook className="h-4 w-4" />
                <span className="text-sm font-medium">Facebook</span>
              </a>
              
              <a 
                href="https://wa.me/918292011844" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex items-center space-x-2 p-2 rounded-lg border transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-green-600 border-green-500 text-white hover:bg-green-700' 
                    : 'bg-green-50 border-green-300 text-green-700 hover:bg-green-100'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`border-t-2 mt-6 pt-4 ${theme === 'dark' ? 'border-green-500' : 'border-green-300'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="flex items-center space-x-2">
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>© 2024 KrishiMitra. Made with</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>for Indian Farmers</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <a 
                href="/privacy" 
                className={`px-3 py-1 rounded-lg border text-sm font-medium transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-green-600 border-green-500 text-white hover:bg-green-700' 
                    : 'bg-green-50 border-green-300 text-green-700 hover:bg-green-100'
                }`}
              >
                Privacy Policy
              </a>
              <a 
                href="/terms" 
                className={`px-3 py-1 rounded-lg border text-sm font-medium transition-all hover:scale-105 ${
                  theme === 'dark' 
                    ? 'bg-green-600 border-green-500 text-white hover:bg-green-700' 
                    : 'bg-green-50 border-green-300 text-green-700 hover:bg-green-100'
                }`}
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

'use client'

import { useState } from 'react'
import { AlertTriangle, MessageSquare, X, Send } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

interface ComplaintFeedbackProps {
  isOpen: boolean
  onClose: () => void
  type: 'complaint' | 'feedback'
}

export default function ComplaintFeedback({ isOpen, onClose, type }: ComplaintFeedbackProps) {
  const { theme } = useTheme()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    priority: 'medium'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      alert(`${type === 'complaint' ? 'Complaint' : 'Feedback'} submitted successfully! We'll get back to you soon.`)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        priority: 'medium'
      })
      setIsSubmitting(false)
      onClose()
    }, 2000)
  }

  if (!isOpen) return null

  const isComplaint = type === 'complaint'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border-4 ${
        theme === 'dark' 
          ? `bg-slate-800 ${isComplaint ? 'border-red-500' : 'border-teal-500'}` 
          : `bg-white ${isComplaint ? 'border-orange-500' : 'border-teal-500'}`
      }`}>
        <div className={`p-6 border-b-2 ${isComplaint ? 'border-orange-400' : 'border-teal-400'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                isComplaint 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                  : 'bg-gradient-to-r from-teal-500 to-cyan-600'
              }`}>
                {isComplaint ? (
                  <AlertTriangle className="h-6 w-6 text-white" />
                ) : (
                  <MessageSquare className="h-6 w-6 text-white" />
                )}
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {isComplaint ? '⚠️ File a Complaint' : '💭 Share Feedback'}
                </h2>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {isComplaint 
                    ? 'Report issues or problems you\'re experiencing' 
                    : 'Help us improve by sharing your suggestions'
                  }
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
              }`}
            >
              <X className={`h-6 w-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-blue-500' 
                    : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
                }`}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-blue-500' 
                    : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
                }`}
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                  theme === 'dark' 
                    ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-blue-500' 
                    : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
                }`}
                placeholder="Enter your phone number"
              />
            </div>

            {isComplaint && (
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Priority Level
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                    theme === 'dark' 
                      ? 'border-gray-600 bg-slate-700 text-white focus:ring-blue-500' 
                      : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
                  }`}
                >
                  <option value="low">🟢 Low Priority</option>
                  <option value="medium">🟡 Medium Priority</option>
                  <option value="high">🔴 High Priority</option>
                  <option value="urgent">🚨 Urgent</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Subject *
            </label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                theme === 'dark' 
                  ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-blue-500' 
                  : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
              }`}
              placeholder={isComplaint ? "Brief description of the issue" : "Brief description of your feedback"}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {isComplaint ? 'Detailed Description *' : 'Your Feedback *'}
            </label>
            <textarea
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-200 resize-none ${
                theme === 'dark' 
                  ? 'border-gray-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-blue-500' 
                  : 'border-gray-300 bg-white text-gray-900 focus:ring-blue-500'
              }`}
              placeholder={isComplaint 
                ? "Please provide detailed information about the issue you're experiencing..."
                : "Please share your suggestions, ideas, or feedback to help us improve..."
              }
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-slate-600 text-white hover:bg-slate-500' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                isComplaint
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                  : 'bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700'
              } text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Submit {isComplaint ? 'Complaint' : 'Feedback'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

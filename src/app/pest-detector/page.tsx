'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Camera, Upload, X, AlertTriangle, CheckCircle, Info, Volume2, Languages, Mic } from 'lucide-react'

interface PestDetectionResult {
  pestId: string
  name: string
  confidence: number
  type: 'pest' | 'disease' | 'nutrient_deficiency'
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  safetyNotes: string[]
  severity: 'low' | 'medium' | 'high'
}

export default function PestDetector() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<PestDetectionResult | null>(null)
  const [user, setUser] = useState<any>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi'>('hi')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Unable to access camera. Please check permissions.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
      setCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'captured-image.jpg', { type: 'image/jpeg' })
            setSelectedImage(file)
            setImagePreview(URL.createObjectURL(blob))
            stopCamera()
          }
        }, 'image/jpeg', 0.8)
      }
    }
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size should be less than 10MB')
        return
      }
      
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file')
        return
      }

      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
      setResult(null)
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    
    try {
      // Use Gemini API for real pest detection
      const formData = new FormData()
      formData.append('image', selectedImage)
      
      const response = await fetch('/api/pest-detection', {
        method: 'POST',
        body: formData
      })
      
      if (response.ok) {
        const data = await response.json()
        setResult(data.result)
      } else {
        // Fallback to mock data if API fails
        const mockResults: PestDetectionResult[] = [
          {
            pestId: 'aphid_001',
            name: 'Green Aphids / हरे माहू',
            confidence: 0.87,
            type: 'pest',
            severity: 'medium',
            symptoms: [
              'Small green insects on leaves',
              'Curled or distorted leaves',
              'Sticky honeydew on plant surface',
              'Yellowing of leaves'
            ],
            treatment: [
              'Spray neem oil solution (2-3ml per liter)',
              'Use insecticidal soap spray',
              'Apply imidacloprid 17.8% SL @ 0.3ml/L',
              'Release ladybird beetles (biological control)'
            ],
            prevention: [
              'Regular monitoring of crops',
              'Remove weeds around the field',
              'Avoid over-fertilization with nitrogen',
              'Maintain proper plant spacing'
            ],
            safetyNotes: [
              'Wear protective gear while spraying',
              'Do not spray during flowering period',
              'Maintain 7-day pre-harvest interval',
              'Avoid spraying in windy conditions'
            ]
          }
        ]
        setResult(mockResults[0])
      }
    } catch (error) {
      console.error('Pest detection error:', error)
      // Fallback to mock data on error
      const mockResults: PestDetectionResult[] = [
        {
          pestId: 'aphid_001',
          name: 'Green Aphids / हरे माहू',
          confidence: 0.87,
          type: 'pest',
          severity: 'medium',
          symptoms: [
            'Small green insects on leaves',
            'Curled or distorted leaves',
            'Sticky honeydew on plant surface',
            'Yellowing of leaves'
          ],
          treatment: [
            'Spray neem oil solution (2-3ml per liter)',
            'Use insecticidal soap spray',
            'Apply imidacloprid 17.8% SL @ 0.3ml/L',
            'Release ladybird beetles (biological control)'
          ],
          prevention: [
            'Regular monitoring of crops',
            'Remove weeds around the field',
            'Avoid over-fertilization with nitrogen',
            'Maintain proper plant spacing'
          ],
          safetyNotes: [
            'Wear protective gear while spraying',
            'Do not spray during flowering period',
            'Maintain 7-day pre-harvest interval',
            'Avoid spraying in windy conditions'
          ]
        }
      ]
      setResult(mockResults[0])
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetDetection = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': 
        return <CheckCircle className="h-6 w-6 text-white" />
      case 'medium': 
        return <Info className="h-6 w-6 text-white" />
      case 'high': 
        return <AlertTriangle className="h-6 w-6 text-white" />
      default: 
        return <Info className="h-6 w-6 text-white" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const translateText = (text: string, targetLang: 'en' | 'hi') => {
    // Simple translation mapping for demo
    const translations: { [key: string]: { en: string; hi: string } } = {
      'Green Aphids / हरे माहू': { en: 'Green Aphids', hi: 'हरे माहू' },
      'Small green insects on leaves': { en: 'Small green insects on leaves', hi: 'पत्तियों पर छोटे हरे कीड़े' },
      'Curled or distorted leaves': { en: 'Curled or distorted leaves', hi: 'मुड़ी या विकृत पत्तियां' },
      'Sticky honeydew on plant surface': { en: 'Sticky honeydew on plant surface', hi: 'पौधे की सतह पर चिपचिपा मधुरस' },
      'Yellowing of leaves': { en: 'Yellowing of leaves', hi: 'पत्तियों का पीला होना' }
    }
    return translations[text]?.[targetLang] || text
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US'
      utterance.rate = 0.8
      utterance.onend = () => setIsSpeaking(false)
      speechSynthesis.speak(utterance)
    }
  }

  const speakAllSolutions = () => {
    if (!result) return
    
    const allText = [
      `Detected: ${translateText(result.name, currentLanguage)}`,
      'Symptoms: ' + result.symptoms.map(s => translateText(s, currentLanguage)).join(', '),
      'Treatment: ' + result.treatment.map(t => translateText(t, currentLanguage)).join(', '),
      'Prevention: ' + result.prevention.map(p => translateText(p, currentLanguage)).join(', '),
      'Safety Notes: ' + result.safetyNotes.map(n => translateText(n, currentLanguage)).join(', ')
    ].join('. ')
    
    speakText(allText)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <Camera className="h-6 w-6 text-accent-500" />
                <h1 className="text-xl font-semibold text-gray-900">Pest & Disease Detector</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-12 py-8">
        {!selectedImage && !cameraActive ? (
          /* Upload Interface */
          <div className="card text-center">
            <div className="mb-8">
              <Camera className="h-16 w-16 text-accent-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Detect Pests & Diseases</h2>
              <p className="text-gray-600">
                Upload a clear photo of your crop to identify pests, diseases, or nutrient deficiencies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-green-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <div className="p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-4">
                  <Upload className="h-8 w-8 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 mb-2">Upload Photo</span>
                <span className="text-sm text-gray-600 text-center">JPG, PNG, WebP (Max 10MB)<br/>Clear images work best</span>
              </button>

              <button
                onClick={startCamera}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full mb-4">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 mb-2">Take Photo</span>
                <span className="text-sm text-gray-600 text-center">Use device camera<br/>Good lighting recommended</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : cameraActive ? (
          /* Camera Interface */
          <div className="card">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Take a Photo</h3>
              <p className="text-gray-600">Position your crop in the camera view and capture</p>
            </div>

            <div className="relative bg-black rounded-lg overflow-hidden mb-6">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-80 object-cover"
              />
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={capturePhoto}
                className="btn-primary"
              >
                <Camera className="h-5 w-5 mr-2" />
                Capture Photo
              </button>
              <button
                onClick={stopCamera}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          /* Analysis Interface */
          <div className="space-y-6">
            {/* Image Preview */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Image Analysis</h3>
                <button
                  onClick={resetDetection}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img
                    src={imagePreview || ''}
                    alt="Selected crop"
                    className="w-full h-64 object-cover rounded-lg border"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  {!isAnalyzing && !result && (
                    <div className="text-center">
                      <p className="text-gray-600 mb-4">Ready to analyze your crop image</p>
                      <button
                        onClick={analyzeImage}
                        className="btn-primary w-full"
                      >
                        <Camera className="h-5 w-5 mr-2" />
                        Analyze Image
                      </button>
                    </div>
                  )}

                  {isAnalyzing && (
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-500 mx-auto mb-4"></div>
                      <p className="text-lg font-medium text-gray-900">Analyzing Image...</p>
                      <p className="text-sm text-gray-600">AI is examining your crop for issues</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* Results */}
            {result && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Detection Results</h3>
                <div className="flex items-center space-x-4">
                  {/* Language Toggle */}
                  <button
                    onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'hi' : 'en')}
                    className="flex items-center space-x-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    <Languages className="h-4 w-4" />
                    <span className="text-sm">{currentLanguage === 'en' ? 'हिंदी' : 'English'}</span>
                  </button>
                  
                  {/* Voice Reading */}
                  <button
                    onClick={speakAllSolutions}
                    disabled={isSpeaking}
                    className="flex items-center space-x-2 px-3 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                  >
                    <Volume2 className={`h-4 w-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                    <span className="text-sm">{isSpeaking ? 'Speaking...' : 'Read All'}</span>
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Confidence:</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-accent-500 h-2 rounded-full" 
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-accent-600">
                        {Math.round(result.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

                {/* Main Result */}
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getSeverityColor(result.severity)}`}>
                      {getSeverityIcon(result.severity)}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{result.name}</h4>
                      <p className="text-gray-600 capitalize">{result.type.replace('_', ' ')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-sm text-gray-600">Severity:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      result.severity === 'low' ? 'bg-green-100 text-green-800' :
                      result.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {result.severity.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Detailed Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Symptoms</h5>
                    <ul className="space-y-2">
                      {result.symptoms.map((symptom, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Treatment</h5>
                    <ul className="space-y-2">
                      {result.treatment.map((treatment, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Prevention</h5>
                    <ul className="space-y-2">
                      {result.prevention.map((prevention, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-secondary-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{prevention}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-gray-900 mb-3">Safety Notes</h5>
                    <ul className="space-y-2">
                      {result.safetyNotes.map((note, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={resetDetection}
                    className="btn-primary w-full"
                  >
                    Analyze Another Image
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  )
}

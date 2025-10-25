'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Camera, 
  Upload, 
  Loader2,
  AlertTriangle,
  CheckCircle,
  Info,
  Leaf,
  Bug
} from 'lucide-react'

interface DetectionResult {
  disease: string
  confidence: number
  severity: 'low' | 'medium' | 'high'
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  safetyNotes: string[]
}

export default function DiseaseDetectionPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setError('File size must be less than 10MB')
        return
      }
      
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file')
        return
      }

      setSelectedImage(file)
      setError(null)
      
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      
      // Create video element for camera preview
      const video = document.createElement('video')
      video.srcObject = stream
      video.play()
      
      // For demo purposes, we'll simulate taking a photo
      setTimeout(() => {
        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(video, 0, 0)
        
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' })
            setSelectedImage(file)
            setImagePreview(canvas.toDataURL())
          }
        })
        
        stream.getTracks().forEach(track => track.stop())
      }, 3000)
      
    } catch (error) {
      setError('Camera access denied or not available')
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    setError(null)

    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock detection result
      const mockResult: DetectionResult = {
        disease: 'Tomato Late Blight',
        confidence: 0.87,
        severity: 'high',
        symptoms: [
          'Dark brown spots on leaves',
          'White fuzzy growth on leaf undersides',
          'Yellowing and wilting of affected areas',
          'Rapid spread during humid conditions'
        ],
        treatment: [
          'Apply copper-based fungicide immediately',
          'Remove and destroy affected plant parts',
          'Improve air circulation around plants',
          'Reduce overhead watering'
        ],
        prevention: [
          'Use disease-resistant varieties',
          'Ensure proper plant spacing',
          'Water at soil level, not on leaves',
          'Apply preventive fungicide sprays'
        ],
        safetyNotes: [
          'Wear protective gear when applying chemicals',
          'Follow label instructions for dosage',
          'Do not harvest for 7 days after treatment',
          'Keep children and pets away from treated areas'
        ]
      }
      
      setResult(mockResult)
    } catch (error) {
      setError('Analysis failed. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return CheckCircle
      case 'medium': return AlertTriangle
      case 'high': return AlertTriangle
      default: return Info
    }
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
                <Bug className="h-6 w-6 text-red-500" />
                <h1 className="text-xl font-semibold text-gray-900">Disease Detection</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedImage ? (
          /* Upload Section */
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <Leaf className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Detect Plant Diseases</h2>
              <p className="text-gray-600">
                Upload a clear photo of your crop to identify diseases and get treatment recommendations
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

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                  <span className="text-red-700">{error}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Analysis Section */
          <div className="space-y-6">
            {/* Image Preview */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Selected Image</h3>
                <button
                  onClick={() => {
                    setSelectedImage(null)
                    setImagePreview(null)
                    setResult(null)
                    setError(null)
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Change Image
                </button>
              </div>
              
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/2">
                  <img
                    src={imagePreview || ''}
                    alt="Selected crop"
                    className="w-full h-64 object-cover rounded-lg border"
                  />
                </div>
                
                <div className="lg:w-1/2 flex flex-col justify-center">
                  {!result && !isAnalyzing && (
                    <button
                      onClick={analyzeImage}
                      className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <div className="flex items-center justify-center space-x-3">
                        <Bug className="h-6 w-6" />
                        <span>Analyze for Diseases</span>
                      </div>
                    </button>
                  )}
                  
                  {isAnalyzing && (
                    <div className="text-center py-8">
                      <Loader2 className="h-12 w-12 animate-spin text-green-500 mx-auto mb-4" />
                      <p className="text-gray-600">Analyzing image with AI...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Results */}
            {result && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Detection Results</h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(result.severity)}`}>
                      {result.severity.toUpperCase()} SEVERITY
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center mb-2">
                      <Bug className="h-6 w-6 text-red-600 mr-2" />
                      <h4 className="text-lg font-semibold text-red-900">{result.disease}</h4>
                    </div>
                    <p className="text-red-700">
                      Confidence: <span className="font-bold">{Math.round(result.confidence * 100)}%</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Symptoms */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-900 mb-3 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      Symptoms
                    </h4>
                    <ul className="space-y-2">
                      {result.symptoms.map((symptom, index) => (
                        <li key={index} className="text-yellow-800 flex items-start">
                          <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatment */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Treatment
                    </h4>
                    <ul className="space-y-2">
                      {result.treatment.map((treatment, index) => (
                        <li key={index} className="text-blue-800 flex items-start">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prevention */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                      <Leaf className="h-5 w-5 mr-2" />
                      Prevention
                    </h4>
                    <ul className="space-y-2">
                      {result.prevention.map((prevention, index) => (
                        <li key={index} className="text-green-800 flex items-start">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {prevention}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Safety Notes */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-900 mb-3 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      Safety Notes
                    </h4>
                    <ul className="space-y-2">
                      {result.safetyNotes.map((note, index) => (
                        <li key={index} className="text-red-800 flex items-start">
                          <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setSelectedImage(null)
                      setImagePreview(null)
                      setResult(null)
                    }}
                    className="flex-1 py-3 px-6 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors"
                  >
                    Analyze Another Image
                  </button>
                  <button
                    onClick={() => router.push('/pesticide-guide')}
                    className="flex-1 py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
                  >
                    View Pesticide Guide
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Upload, 
  Camera, 
  MapPin, 
  Beaker, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Droplets,
  Zap,
  Leaf,
  MessageCircle
} from 'lucide-react'
import VoiceAssistant from '@/components/VoiceAssistant'

interface SoilData {
  ph: number
  nitrogen: number
  phosphorus: number
  potassium: number
  organicMatter: number
  moisture: number
}

export default function SoilAnalysis() {
  const router = useRouter()
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [soilData, setSoilData] = useState<SoilData | null>(null)
  const [location, setLocation] = useState<string>('Your Farm Location')

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeSoil = () => {
    setAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setSoilData({
        ph: 6.8,
        nitrogen: 45,
        phosphorus: 32,
        potassium: 28,
        organicMatter: 3.2,
        moisture: 65
      })
      setAnalyzing(false)
    }, 3000)
  }

  const getRecommendations = () => {
    if (!soilData) return []
    
    const recommendations = []
    
    if (soilData.ph < 6.0) {
      recommendations.push({
        type: 'warning',
        title: 'Soil pH Too Low',
        description: 'Add lime to increase soil pH for better nutrient absorption',
        icon: AlertCircle
      })
    } else if (soilData.ph > 7.5) {
      recommendations.push({
        type: 'warning',
        title: 'Soil pH Too High', 
        description: 'Add sulfur or organic matter to lower soil pH',
        icon: AlertCircle
      })
    } else {
      recommendations.push({
        type: 'success',
        title: 'Optimal pH Level',
        description: 'Your soil pH is in the ideal range for most crops',
        icon: CheckCircle
      })
    }

    if (soilData.nitrogen < 40) {
      recommendations.push({
        type: 'warning',
        title: 'Low Nitrogen',
        description: 'Apply nitrogen-rich fertilizer or compost to boost plant growth',
        icon: AlertCircle
      })
    }

    if (soilData.organicMatter < 3.0) {
      recommendations.push({
        type: 'warning',
        title: 'Low Organic Matter',
        description: 'Add compost or organic fertilizers to improve soil structure',
        icon: AlertCircle
      })
    }

    return recommendations
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-green-500 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 hover:text-green-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-green-800">Soil Analysis</h1>
              <p className="text-green-600">AI-powered soil health assessment</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-green-600" />
            <span className="text-green-700">{location}</span>
          </div>
        </div>
      </header>

      {/* Voice Assistant Button */}
      <button
        onClick={() => setShowVoiceAssistant(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse"
        title="Voice Assistant - Agricultural Assistant"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Voice Assistant */}
      <VoiceAssistant 
        isOpen={showVoiceAssistant} 
        onClose={() => setShowVoiceAssistant(false)} 
      />

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
            <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
              <Beaker className="h-6 w-6 mr-3 text-green-600" />
              Upload Soil Sample
            </h2>
            
            {!selectedImage ? (
              <div className="border-4 border-dashed border-green-300 rounded-xl p-8 text-center hover:border-green-500 transition-colors">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Camera className="h-16 w-16 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-800">Take or Upload Photo</h3>
                    <p className="text-green-600">Upload a clear image of your soil sample</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <label className="cursor-pointer bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center space-x-2">
                      <Upload className="h-5 w-5" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <label className="cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center space-x-2">
                      <Camera className="h-5 w-5" />
                      <span>Take Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Soil sample"
                    className="w-full h-64 object-cover rounded-xl border-4 border-green-300"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                  >
                    ×
                  </button>
                </div>
                
                {!analyzing && !soilData && (
                  <button
                    onClick={analyzeSoil}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <Beaker className="h-5 w-5" />
                    <span>Analyze Soil</span>
                  </button>
                )}
                
                {analyzing && (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-green-700 font-medium">Analyzing soil composition...</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {soilData && (
              <>
                {/* Soil Metrics */}
                <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
                  <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
                    <TrendingUp className="h-6 w-6 mr-3 text-green-600" />
                    Soil Analysis Results
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                      <div className="flex items-center justify-between">
                        <span className="text-green-700 font-medium">pH Level</span>
                        <span className="text-2xl font-bold text-green-800">{soilData.ph}</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${(soilData.ph / 14) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                      <div className="flex items-center justify-between">
                        <span className="text-blue-700 font-medium">Nitrogen</span>
                        <span className="text-2xl font-bold text-blue-800">{soilData.nitrogen}%</span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${soilData.nitrogen}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200">
                      <div className="flex items-center justify-between">
                        <span className="text-orange-700 font-medium">Phosphorus</span>
                        <span className="text-2xl font-bold text-orange-800">{soilData.phosphorus}%</span>
                      </div>
                      <div className="w-full bg-orange-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-orange-600 h-2 rounded-full" 
                          style={{ width: `${soilData.phosphorus}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                      <div className="flex items-center justify-between">
                        <span className="text-purple-700 font-medium">Potassium</span>
                        <span className="text-2xl font-bold text-purple-800">{soilData.potassium}%</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${soilData.potassium}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="bg-emerald-50 p-4 rounded-lg border-2 border-emerald-200">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-700 font-medium">Organic Matter</span>
                        <span className="text-2xl font-bold text-emerald-800">{soilData.organicMatter}%</span>
                      </div>
                      <div className="w-full bg-emerald-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-emerald-600 h-2 rounded-full" 
                          style={{ width: `${(soilData.organicMatter / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="bg-cyan-50 p-4 rounded-lg border-2 border-cyan-200">
                      <div className="flex items-center justify-between">
                        <span className="text-cyan-700 font-medium">Moisture</span>
                        <span className="text-2xl font-bold text-cyan-800">{soilData.moisture}%</span>
                      </div>
                      <div className="w-full bg-cyan-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-cyan-600 h-2 rounded-full" 
                          style={{ width: `${soilData.moisture}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
                  <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
                    <Leaf className="h-6 w-6 mr-3 text-green-600" />
                    Recommendations
                  </h2>
                  
                  <div className="space-y-4">
                    {getRecommendations().map((rec, index) => (
                      <div 
                        key={index}
                        className={`p-4 rounded-lg border-2 ${
                          rec.type === 'success' 
                            ? 'bg-green-50 border-green-300' 
                            : 'bg-yellow-50 border-yellow-300'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <rec.icon className={`h-6 w-6 mt-1 ${
                            rec.type === 'success' ? 'text-green-600' : 'text-yellow-600'
                          }`} />
                          <div>
                            <h3 className={`font-semibold ${
                              rec.type === 'success' ? 'text-green-800' : 'text-yellow-800'
                            }`}>
                              {rec.title}
                            </h3>
                            <p className={`text-sm ${
                              rec.type === 'success' ? 'text-green-700' : 'text-yellow-700'
                            }`}>
                              {rec.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

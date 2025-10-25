'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Calculator, 
  Sprout, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Droplets,
  Zap,
  MessageCircle,
  MapPin
} from 'lucide-react'
import VoiceAssistant from '@/components/VoiceAssistant'

interface CropData {
  name: string
  season: string
  area: number
  soilType: string
  previousCrop: string
}

interface FertilizerRecommendation {
  type: string
  amount: number
  unit: string
  timing: string
  cost: number
  description: string
}

export default function FertilizerCalculator() {
  const router = useRouter()
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [cropData, setCropData] = useState<CropData>({
    name: '',
    season: '',
    area: 0,
    soilType: '',
    previousCrop: ''
  })
  const [recommendations, setRecommendations] = useState<FertilizerRecommendation[]>([])
  const [calculating, setCalculating] = useState(false)

  const crops = [
    'Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane', 'Soybean', 
    'Tomato', 'Potato', 'Onion', 'Groundnut', 'Mustard', 'Barley'
  ]

  const seasons = ['Kharif', 'Rabi', 'Zaid']
  const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Black Cotton', 'Red', 'Alluvial']

  const calculateFertilizer = () => {
    setCalculating(true)
    
    // Simulate calculation
    setTimeout(() => {
      const baseRecommendations: FertilizerRecommendation[] = [
        {
          type: 'Urea (Nitrogen)',
          amount: Math.round(cropData.area * 120),
          unit: 'kg',
          timing: 'Split application: 50% at sowing, 25% at tillering, 25% at flowering',
          cost: Math.round(cropData.area * 120 * 6),
          description: 'Essential for vegetative growth and leaf development'
        },
        {
          type: 'DAP (Phosphorus)',
          amount: Math.round(cropData.area * 80),
          unit: 'kg',
          timing: 'Full dose at sowing time',
          cost: Math.round(cropData.area * 80 * 25),
          description: 'Promotes root development and early plant establishment'
        },
        {
          type: 'MOP (Potassium)',
          amount: Math.round(cropData.area * 60),
          unit: 'kg',
          timing: '50% at sowing, 50% at flowering stage',
          cost: Math.round(cropData.area * 60 * 18),
          description: 'Improves disease resistance and grain quality'
        },
        {
          type: 'Zinc Sulphate',
          amount: Math.round(cropData.area * 25),
          unit: 'kg',
          timing: 'Apply once at sowing',
          cost: Math.round(cropData.area * 25 * 45),
          description: 'Micronutrient for better yield and plant health'
        }
      ]
      
      setRecommendations(baseRecommendations)
      setCalculating(false)
    }, 2000)
  }

  const getTotalCost = () => {
    return recommendations.reduce((total, rec) => total + rec.cost, 0)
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
              <h1 className="text-2xl font-bold text-green-800">Fertilizer Calculator</h1>
              <p className="text-green-600">Get precise fertilizer recommendations</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-green-600" />
            <span className="text-green-700">Your Farm</span>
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
          {/* Input Form */}
          <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
            <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
              <Calculator className="h-6 w-6 mr-3 text-green-600" />
              Crop Information
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Select Crop
                </label>
                <select
                  value={cropData.name}
                  onChange={(e) => setCropData({...cropData, name: e.target.value})}
                  className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                >
                  <option value="">Choose a crop</option>
                  {crops.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Season
                </label>
                <select
                  value={cropData.season}
                  onChange={(e) => setCropData({...cropData, season: e.target.value})}
                  className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                >
                  <option value="">Select season</option>
                  {seasons.map(season => (
                    <option key={season} value={season}>{season}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Area (Acres)
                </label>
                <input
                  type="number"
                  value={cropData.area || ''}
                  onChange={(e) => setCropData({...cropData, area: parseFloat(e.target.value) || 0})}
                  placeholder="Enter area in acres"
                  className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Soil Type
                </label>
                <select
                  value={cropData.soilType}
                  onChange={(e) => setCropData({...cropData, soilType: e.target.value})}
                  className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                >
                  <option value="">Select soil type</option>
                  {soilTypes.map(soil => (
                    <option key={soil} value={soil}>{soil}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Previous Crop
                </label>
                <select
                  value={cropData.previousCrop}
                  onChange={(e) => setCropData({...cropData, previousCrop: e.target.value})}
                  className="w-full p-3 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                >
                  <option value="">Select previous crop</option>
                  {crops.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                  <option value="Fallow">Fallow Land</option>
                </select>
              </div>

              <button
                onClick={calculateFertilizer}
                disabled={!cropData.name || !cropData.area || calculating}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Calculator className="h-5 w-5" />
                <span>{calculating ? 'Calculating...' : 'Calculate Fertilizer'}</span>
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {calculating && (
              <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent mx-auto mb-4"></div>
                <p className="text-green-700 font-medium">Calculating optimal fertilizer requirements...</p>
              </div>
            )}

            {recommendations.length > 0 && (
              <>
                {/* Cost Summary */}
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
                  <h2 className="text-xl font-bold mb-4 flex items-center">
                    <TrendingUp className="h-6 w-6 mr-3" />
                    Cost Summary
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-green-100">Total Area</p>
                      <p className="text-2xl font-bold">{cropData.area} Acres</p>
                    </div>
                    <div>
                      <p className="text-green-100">Total Cost</p>
                      <p className="text-2xl font-bold">₹{getTotalCost().toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Fertilizer Recommendations */}
                <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
                  <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
                    <Sprout className="h-6 w-6 mr-3 text-green-600" />
                    Fertilizer Recommendations
                  </h2>
                  
                  <div className="space-y-4">
                    {recommendations.map((rec, index) => (
                      <div key={index} className="border-2 border-green-200 rounded-lg p-4 hover:border-green-400 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-green-800 text-lg">{rec.type}</h3>
                            <p className="text-green-600 text-sm">{rec.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-700">{rec.amount} {rec.unit}</p>
                            <p className="text-green-600">₹{rec.cost.toLocaleString()}</p>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 rounded-lg p-3 border-2 border-green-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <AlertTriangle className="h-4 w-4 text-green-600" />
                            <span className="font-medium text-green-700">Application Timing</span>
                          </div>
                          <p className="text-green-600 text-sm">{rec.timing}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Tips */}
                <div className="bg-white rounded-2xl p-6 border-4 border-green-300 shadow-lg">
                  <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-green-600" />
                    Application Tips
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Droplets className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <p className="font-medium text-green-800">Soil Moisture</p>
                        <p className="text-green-600 text-sm">Apply fertilizers when soil has adequate moisture for better nutrient uptake</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Zap className="h-5 w-5 text-yellow-600 mt-1" />
                      <div>
                        <p className="font-medium text-green-800">Weather Conditions</p>
                        <p className="text-green-600 text-sm">Avoid application during heavy rain or extreme heat conditions</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Sprout className="h-5 w-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium text-green-800">Uniform Distribution</p>
                        <p className="text-green-600 text-sm">Ensure even distribution across the field for optimal results</p>
                      </div>
                    </div>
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

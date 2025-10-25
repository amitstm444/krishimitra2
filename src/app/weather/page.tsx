'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Cloud, 
  Sun, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Droplets, 
  Eye, 
  Gauge,
  Calendar,
  MapPin,
  AlertTriangle,
  Info,
  Sprout
} from 'lucide-react'

interface WeatherData {
  current: {
    temperature: number
    humidity: number
    windSpeed: number
    windDirection: string
    pressure: number
    visibility: number
    uvIndex: number
    condition: string
    icon: string
    feelsLike: number
  }
  forecast: Array<{
    date: string
    day: string
    high: number
    low: number
    condition: string
    icon: string
    precipitation: number
    windSpeed: number
  }>
  alerts: Array<{
    type: 'warning' | 'advisory' | 'info'
    title: string
    description: string
    farmingImpact: string
    recommendations: string[]
  }>
  farmingAdvice: {
    irrigation: string
    fieldWork: string
    pestRisk: string
    harvesting: string
  }
}

export default function WeatherPage() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [selectedDay, setSelectedDay] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    setUser(JSON.parse(userData))
    fetchWeatherData(JSON.parse(userData).location)
  }, [router])

  const fetchWeatherData = async (location: any) => {
    setLoading(true)
    
    // Mock weather data - replace with actual API call
    setTimeout(() => {
      const mockWeather: WeatherData = {
        current: {
          temperature: 28,
          humidity: 65,
          windSpeed: 12,
          windDirection: 'NW',
          pressure: 1013,
          visibility: 10,
          uvIndex: 6,
          condition: 'Partly Cloudy',
          icon: 'partly-cloudy',
          feelsLike: 31
        },
        forecast: [
          {
            date: '2024-12-09',
            day: 'Today',
            high: 30,
            low: 22,
            condition: 'Partly Cloudy',
            icon: 'partly-cloudy',
            precipitation: 10,
            windSpeed: 12
          },
          {
            date: '2024-12-10',
            day: 'Tomorrow',
            high: 32,
            low: 24,
            condition: 'Sunny',
            icon: 'sunny',
            precipitation: 0,
            windSpeed: 8
          },
          {
            date: '2024-12-11',
            day: 'Wednesday',
            high: 26,
            low: 20,
            condition: 'Rainy',
            icon: 'rainy',
            precipitation: 80,
            windSpeed: 15
          },
          {
            date: '2024-12-12',
            day: 'Thursday',
            high: 25,
            low: 19,
            condition: 'Cloudy',
            icon: 'cloudy',
            precipitation: 40,
            windSpeed: 10
          },
          {
            date: '2024-12-13',
            day: 'Friday',
            high: 29,
            low: 23,
            condition: 'Partly Cloudy',
            icon: 'partly-cloudy',
            precipitation: 20,
            windSpeed: 9
          },
          {
            date: '2024-12-14',
            day: 'Saturday',
            high: 28,
            low: 22,
            condition: 'Sunny',
            icon: 'sunny',
            precipitation: 0,
            windSpeed: 8
          },
          {
            date: '2024-12-15',
            day: 'Sunday',
            high: 27,
            low: 21,
            condition: 'Cloudy',
            icon: 'cloudy',
            precipitation: 30,
            windSpeed: 12
          }
        ],
        alerts: [
          {
            type: 'warning',
            title: 'Heavy Rain Expected',
            description: 'Moderate to heavy rainfall expected on Wednesday',
            farmingImpact: 'Field operations may be delayed. Risk of waterlogging in low-lying areas.',
            recommendations: [
              'Postpone harvesting activities',
              'Ensure proper drainage in fields',
              'Cover stored grain and equipment',
              'Apply fungicide before rain if crops are susceptible'
            ]
          },
          {
            type: 'advisory',
            title: 'Optimal Spraying Conditions',
            description: 'Low wind conditions favorable for pesticide application',
            farmingImpact: 'Good conditions for chemical spraying with minimal drift.',
            recommendations: [
              'Plan pesticide applications for early morning',
              'Avoid spraying during peak temperature hours',
              'Check wind direction before application'
            ]
          }
        ],
        farmingAdvice: {
          irrigation: 'Reduce irrigation frequency due to expected rainfall. Monitor soil moisture levels.',
          fieldWork: 'Complete urgent field operations before Wednesday. Avoid heavy machinery on wet soil.',
          pestRisk: 'High humidity may increase fungal disease risk. Monitor crops closely.',
          harvesting: 'Harvest mature crops before rain. Ensure proper drying of harvested produce.'
        }
      }
      
      setWeather(mockWeather)
      setLoading(false)
    }, 1500)
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="h-16 w-16" />
      case 'partly-cloudy': return <Cloud className="h-16 w-16" />
      case 'cloudy': return <Cloud className="h-16 w-16" />
      case 'rainy': return <CloudRain className="h-16 w-16" />
      case 'stormy': return <CloudRain className="h-16 w-16" />
      default: return <Cloud className="h-16 w-16" />
    }
  }

  const getWeatherIconSmall = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="h-8 w-8 text-secondary-600" />
      case 'partly-cloudy': return <Cloud className="h-8 w-8 text-secondary-600" />
      case 'cloudy': return <Cloud className="h-8 w-8 text-secondary-600" />
      case 'rainy': return <CloudRain className="h-8 w-8 text-secondary-600" />
      case 'stormy': return <CloudRain className="h-8 w-8 text-secondary-600" />
      default: return <Cloud className="h-8 w-8 text-secondary-600" />
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-5 w-5" />
      case 'advisory': return <Info className="h-5 w-5" />
      case 'info': return <Info className="h-5 w-5" />
      default: return <Info className="h-5 w-5" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-red-50 border-red-200 text-red-800'
      case 'advisory': return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800'
      default: return 'bg-gray-50 border-gray-200 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading weather data...</p>
        </div>
      </div>
    )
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
                <Cloud className="h-6 w-6 text-secondary-500" />
                <h1 className="text-xl font-semibold text-gray-900">Weather & Alerts</h1>
              </div>
            </div>
            {user && (
              <div className="text-sm text-gray-600">
                {user.location?.city || 'Your Location'}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Current Weather */}
        {weather && (
          <>
            <div className="bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center">
                    <Cloud className="h-6 w-6 mr-2" />
                    Current Weather
                  </h2>
                  <div className="flex items-center space-x-4 mb-6">
                    {getWeatherIcon(weather.current.condition)}
                    <div>
                      <div className="text-5xl font-bold">{weather.current.temperature}°C</div>
                      <div className="text-lg opacity-90">{weather.current.condition}</div>
                      <div className="text-sm opacity-75">Feels like {weather.current.feelsLike}°C</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Droplets className="h-5 w-5" />
                      <span className="text-sm opacity-90">Humidity</span>
                    </div>
                    <div className="text-2xl font-bold">{weather.current.humidity}%</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Wind className="h-5 w-5" />
                      <span className="text-sm opacity-90">Wind</span>
                    </div>
                    <div className="text-2xl font-bold">{weather.current.windSpeed} km/h</div>
                    <div className="text-xs opacity-75">{weather.current.windDirection}</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Gauge className="h-5 w-5" />
                      <span className="text-sm opacity-90">Pressure</span>
                    </div>
                    <div className="text-2xl font-bold">{weather.current.pressure}</div>
                    <div className="text-xs opacity-75">hPa</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Eye className="h-5 w-5" />
                      <span className="text-sm opacity-90">Visibility</span>
                    </div>
                    <div className="text-2xl font-bold">{weather.current.visibility}</div>
                    <div className="text-xs opacity-75">km</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 7-Day Forecast */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="h-6 w-6 mr-2 text-blue-600" />
                7-Day Forecast
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {weather.forecast.map((day, index) => (
                  <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center hover:shadow-lg transition-shadow duration-200">
                    <div className="font-semibold text-gray-900 mb-2">{day.day}</div>
                    <div className="flex justify-center mb-3">
                      {getWeatherIconSmall(day.condition)}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">{day.condition}</div>
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-gray-900">{day.high}°</span>
                      <span className="text-gray-600">{day.low}°</span>
                    </div>
                    <div className="text-xs text-blue-600 mt-2">💧 {day.precipitation}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weather Alerts */}
            {weather.alerts && weather.alerts.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-2 text-orange-600" />
                  Weather Alerts
                </h3>
                <div className="space-y-4">
                  {weather.alerts.map((alert, index) => (
                    <div key={index} className={`border-l-4 rounded-lg p-6 ${getAlertColor(alert.type)} shadow-sm`}>
                      <div className="flex items-start space-x-3">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-2">{alert.title}</h4>
                          <p className="mb-3">{alert.description}</p>
                          <div className="bg-white/50 rounded-lg p-4 mb-4">
                            <h5 className="font-semibold mb-2">🌾 Farming Impact:</h5>
                            <p className="text-sm">{alert.farmingImpact}</p>
                          </div>
                          <div>
                            <h5 className="font-semibold mb-2">📋 Recommendations:</h5>
                            <ul className="space-y-1">
                              {alert.recommendations.map((rec, idx) => (
                                <li key={idx} className="text-sm flex items-start space-x-2">
                                  <span className="text-green-600 mt-1">•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Farming Advice */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Sprout className="h-6 w-6 mr-2 text-green-600" />
                Farming Advice
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5">
                  <h4 className="font-bold text-green-800 mb-3 flex items-center">
                    <Droplets className="h-5 w-5 mr-2" />
                    Irrigation
                  </h4>
                  <p className="text-sm text-gray-700">{weather.farmingAdvice.irrigation}</p>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <Wind className="h-5 w-5 mr-2" />
                    Field Work
                  </h4>
                  <p className="text-sm text-gray-700">{weather.farmingAdvice.fieldWork}</p>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5">
                  <h4 className="font-bold text-orange-800 mb-3 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Pest Risk
                  </h4>
                  <p className="text-sm text-gray-700">{weather.farmingAdvice.pestRisk}</p>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5">
                  <h4 className="font-bold text-purple-800 mb-3 flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Harvesting
                  </h4>
                  <p className="text-sm text-gray-700">{weather.farmingAdvice.harvesting}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

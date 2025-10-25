'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  Shield, 
  AlertTriangle, 
  Phone, 
  MapPin,
  Clock,
  Package,
  Truck,
  Store,
  Info,
  Heart,
  Droplets
} from 'lucide-react'

interface PesticideInfo {
  id: string
  name: string
  category: 'Insecticide' | 'Fungicide' | 'Herbicide' | 'Bactericide'
  activeIngredient: string
  targetPests: string[]
  crops: string[]
  dosage: string
  applicationMethod: string
  safetyPeriod: number
  precautions: string[]
  symptoms: string[]
  firstAid: string[]
  nearbyShops: ShopInfo[]
}

interface ShopInfo {
  name: string
  address: string
  distance: number
  phone: string
  availability: 'In Stock' | 'Limited' | 'Out of Stock'
  price: number
  quantity: string
}

export default function PesticideGuidePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [pesticides, setPesticides] = useState<PesticideInfo[]>([])
  const [selectedPesticide, setSelectedPesticide] = useState<PesticideInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    loadPesticideData()
  }, [])

  const loadPesticideData = async () => {
    setLoading(true)
    
    // Mock comprehensive pesticide data
    const mockData: PesticideInfo[] = [
      {
        id: 'chlorpyrifos',
        name: 'Chlorpyrifos 20% EC',
        category: 'Insecticide',
        activeIngredient: 'Chlorpyrifos 20%',
        targetPests: ['Aphids', 'Thrips', 'Bollworm', 'Stem Borer', 'Leaf Folder'],
        crops: ['Cotton', 'Rice', 'Sugarcane', 'Vegetables'],
        dosage: '2-2.5 ml per liter of water',
        applicationMethod: 'Foliar spray during early morning or evening',
        safetyPeriod: 15,
        precautions: [
          'Wear protective clothing and gloves',
          'Use face mask during application',
          'Do not spray during flowering period',
          'Avoid contact with skin and eyes'
        ],
        symptoms: [
          'Nausea and vomiting',
          'Headache and dizziness',
          'Skin irritation',
          'Difficulty breathing'
        ],
        firstAid: [
          'Remove contaminated clothing immediately',
          'Wash affected skin with soap and water',
          'If inhaled, move to fresh air',
          'Seek immediate medical attention'
        ],
        nearbyShops: [
          {
            name: 'Krishi Seva Kendra',
            address: 'Main Market, Sector 15, Delhi',
            distance: 2.5,
            phone: '+91 9876543210',
            availability: 'In Stock',
            price: 450,
            quantity: '500ml bottle'
          },
          {
            name: 'Farmers Choice Store',
            address: 'Agricultural Market, Gurgaon',
            distance: 8.2,
            phone: '+91 9876543211',
            availability: 'Limited',
            price: 425,
            quantity: '500ml bottle'
          },
          {
            name: 'Green Valley Agro',
            address: 'Mandi Road, Faridabad',
            distance: 12.1,
            phone: '+91 9876543212',
            availability: 'In Stock',
            price: 460,
            quantity: '500ml bottle'
          }
        ]
      },
      {
        id: 'mancozeb',
        name: 'Mancozeb 75% WP',
        category: 'Fungicide',
        activeIngredient: 'Mancozeb 75%',
        targetPests: ['Late Blight', 'Early Blight', 'Downy Mildew', 'Anthracnose'],
        crops: ['Tomato', 'Potato', 'Grapes', 'Onion'],
        dosage: '2-3 grams per liter of water',
        applicationMethod: 'Foliar spray with proper coverage',
        safetyPeriod: 7,
        precautions: [
          'Use protective equipment',
          'Avoid spraying in windy conditions',
          'Do not mix with alkaline products',
          'Store in cool, dry place'
        ],
        symptoms: [
          'Skin and eye irritation',
          'Respiratory problems',
          'Allergic reactions',
          'Stomach upset if ingested'
        ],
        firstAid: [
          'Flush eyes with clean water for 15 minutes',
          'Wash skin thoroughly with soap',
          'If swallowed, drink plenty of water',
          'Contact poison control center'
        ],
        nearbyShops: [
          {
            name: 'Agri Solutions Hub',
            address: 'Vegetable Market, Azadpur, Delhi',
            distance: 5.8,
            phone: '+91 9876543213',
            availability: 'In Stock',
            price: 320,
            quantity: '1kg pack'
          },
          {
            name: 'Modern Krishi Store',
            address: 'Industrial Area, Sonipat',
            distance: 15.3,
            phone: '+91 9876543214',
            availability: 'In Stock',
            price: 310,
            quantity: '1kg pack'
          }
        ]
      },
      {
        id: 'glyphosate',
        name: 'Glyphosate 41% SL',
        category: 'Herbicide',
        activeIngredient: 'Glyphosate 41%',
        targetPests: ['Annual Weeds', 'Perennial Weeds', 'Grasses'],
        crops: ['Non-crop areas', 'Orchards', 'Plantation crops'],
        dosage: '3-5 ml per liter of water',
        applicationMethod: 'Directed spray on weeds, avoid crop contact',
        safetyPeriod: 3,
        precautions: [
          'Extremely toxic - handle with care',
          'Use only in calm weather',
          'Prevent drift to desirable plants',
          'Wash hands thoroughly after use'
        ],
        symptoms: [
          'Severe skin burns',
          'Eye damage',
          'Respiratory distress',
          'Gastrointestinal problems'
        ],
        firstAid: [
          'Remove from exposure immediately',
          'Flush with large amounts of water',
          'Do not induce vomiting if swallowed',
          'Get emergency medical help immediately'
        ],
        nearbyShops: [
          {
            name: 'Professional Agro Care',
            address: 'Highway Market, NH-1, Delhi',
            distance: 7.2,
            phone: '+91 9876543215',
            availability: 'Limited',
            price: 680,
            quantity: '1L bottle'
          }
        ]
      }
    ]
    
    setPesticides(mockData)
    setLoading(false)
  }

  const filteredPesticides = pesticides.filter(pesticide => {
    const matchesSearch = pesticide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pesticide.targetPests.some(pest => pest.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === '' || pesticide.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'In Stock': return 'text-green-600 bg-green-100'
      case 'Limited': return 'text-yellow-600 bg-yellow-100'
      case 'Out of Stock': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Insecticide': return 'bg-red-100 text-red-800'
      case 'Fungicide': return 'bg-blue-100 text-blue-800'
      case 'Herbicide': return 'bg-green-100 text-green-800'
      case 'Bactericide': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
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
                <Shield className="h-6 w-6 text-red-500" />
                <h1 className="text-xl font-semibold text-gray-900">Pesticide & Medical Guide</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedPesticide ? (
          <>
            {/* Search and Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search pesticides, pests, or crops..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 pl-12 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCategory === '' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All Categories
                  </button>
                  {['Insecticide', 'Fungicide', 'Herbicide', 'Bactericide'].map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        selectedCategory === category 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
              <div className="flex items-center mb-4">
                <Phone className="h-6 w-6 text-red-600 mr-3" />
                <h3 className="text-lg font-bold text-red-900">Emergency Contacts</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800">Poison Control</h4>
                  <p className="text-red-700 font-bold text-lg">1066</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800">Medical Emergency</h4>
                  <p className="text-red-700 font-bold text-lg">108</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800">Agriculture Helpline</h4>
                  <p className="text-red-700 font-bold text-lg">1800-180-1551</p>
                </div>
              </div>
            </div>

            {/* Pesticide List */}
            <div className="grid gap-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading pesticide information...</p>
                </div>
              ) : (
                filteredPesticides.map((pesticide) => (
                  <div key={pesticide.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{pesticide.name}</h3>
                            <div className="flex items-center space-x-2 mb-2">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(pesticide.category)}`}>
                                {pesticide.category}
                              </span>
                              <span className="text-gray-600">•</span>
                              <span className="text-gray-600">{pesticide.activeIngredient}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-gray-600">{pesticide.safetyPeriod} days safety period</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Target Pests</h4>
                            <div className="flex flex-wrap gap-1">
                              {pesticide.targetPests.slice(0, 3).map((pest, index) => (
                                <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                                  {pest}
                                </span>
                              ))}
                              {pesticide.targetPests.length > 3 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                  +{pesticide.targetPests.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Suitable Crops</h4>
                            <div className="flex flex-wrap gap-1">
                              {pesticide.crops.map((crop, index) => (
                                <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                  {crop}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <button
                            onClick={() => setSelectedPesticide(pesticide)}
                            className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                          >
                            View Details & Safety Info
                          </button>
                          <button className="flex-1 py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors">
                            Find Nearby Shops
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          /* Detailed View */
          <div className="space-y-6">
            <button
              onClick={() => setSelectedPesticide(null)}
              className="flex items-center text-green-600 hover:text-green-700 font-medium"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Pesticide List
            </button>

            {/* Basic Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedPesticide.name}</h2>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedPesticide.category)}`}>
                      {selectedPesticide.category}
                    </span>
                    <span className="text-gray-600">{selectedPesticide.activeIngredient}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-orange-600 mb-1">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="font-semibold">{selectedPesticide.safetyPeriod} days</span>
                  </div>
                  <span className="text-sm text-gray-600">Safety period</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Application Details</h4>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                      <span className="text-gray-700"><strong>Dosage:</strong> {selectedPesticide.dosage}</span>
                    </div>
                    <div className="flex items-start">
                      <Info className="h-4 w-4 text-blue-500 mr-2 mt-0.5" />
                      <span className="text-gray-700"><strong>Method:</strong> {selectedPesticide.applicationMethod}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Target Information</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">Target Pests:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedPesticide.targetPests.map((pest, index) => (
                          <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                            {pest}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">Suitable Crops:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedPesticide.crops.map((crop, index) => (
                          <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Precautions */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-yellow-900 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Safety Precautions
                </h3>
                <ul className="space-y-2">
                  {selectedPesticide.precautions.map((precaution, index) => (
                    <li key={index} className="text-yellow-800 flex items-start">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {precaution}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Poisoning Symptoms */}
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-red-900 mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Poisoning Symptoms
                </h3>
                <ul className="space-y-2">
                  {selectedPesticide.symptoms.map((symptom, index) => (
                    <li key={index} className="text-red-800 flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {symptom}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* First Aid */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                <Heart className="h-5 w-5 mr-2" />
                First Aid Measures
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedPesticide.firstAid.map((aid, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg">
                    <div className="flex items-start">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-blue-800">{aid}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Shops */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <Store className="h-5 w-5 mr-2" />
                Nearby Shops & Availability
              </h3>
              
              <div className="grid gap-4">
                {selectedPesticide.nearbyShops.map((shop, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-900">{shop.name}</h4>
                            <div className="flex items-center text-gray-600 mt-1">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span className="text-sm">{shop.address}</span>
                            </div>
                            <div className="flex items-center text-gray-600 mt-1">
                              <Truck className="h-4 w-4 mr-1" />
                              <span className="text-sm">{shop.distance} km away</span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAvailabilityColor(shop.availability)}`}>
                            {shop.availability}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <Package className="h-4 w-4 text-gray-500 mr-1" />
                              <span className="text-sm text-gray-600">{shop.quantity}</span>
                            </div>
                            <div className="text-lg font-bold text-green-600">
                              ₹{shop.price}
                            </div>
                          </div>
                          <a
                            href={`tel:${shop.phone}`}
                            className="flex items-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                          >
                            <Phone className="h-4 w-4 mr-2" />
                            Call Shop
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

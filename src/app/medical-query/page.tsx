'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Stethoscope, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Search,
  Filter,
  Navigation,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  Info,
  Volume2,
  Languages
} from 'lucide-react'

interface MedicalStore {
  id: string
  name: string
  type: 'pharmacy' | 'agri_store' | 'veterinary'
  address: string
  city: string
  state: string
  phone: string
  rating: number
  distance: number
  openHours: string
  specialties: string[]
  medicines: string[]
  pesticides: string[]
  isOpen: boolean
  coordinates: { lat: number; lng: number }
}

interface Medicine {
  id: string
  name: string
  type: 'pesticide' | 'fertilizer' | 'medicine' | 'supplement'
  description: string
  usage: string
  dosage: string
  precautions: string[]
  sideEffects: string[]
  price: number
  availability: 'high' | 'medium' | 'low'
  stores: string[]
}

export default function MedicalQueryPage() {
  const [stores, setStores] = useState<MedicalStore[]>([])
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi'>('hi')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    setUser(JSON.parse(userData))
    fetchMedicalData()
  }, [router])

  const fetchMedicalData = async () => {
    setLoading(true)
    
    // Mock data for medical stores and medicines
    setTimeout(() => {
      const mockStores: MedicalStore[] = [
        {
          id: 'store_001',
          name: 'Krishi Seva Kendra',
          type: 'agri_store',
          address: 'Main Market, Sector 15',
          city: 'Ludhiana',
          state: 'Punjab',
          phone: '+91 9876543210',
          rating: 4.5,
          distance: 2.3,
          openHours: '8:00 AM - 8:00 PM',
          specialties: ['Pesticides', 'Fertilizers', 'Seeds'],
          medicines: ['Neem Oil', 'Imidacloprid', 'Chlorpyrifos'],
          pesticides: ['Roundup', 'Bavistin', 'Monocrotophos'],
          isOpen: true,
          coordinates: { lat: 30.9010, lng: 75.8573 }
        },
        {
          id: 'store_002',
          name: 'Agro Medical Center',
          type: 'pharmacy',
          address: 'Civil Lines, Near Hospital',
          city: 'Ludhiana',
          state: 'Punjab',
          phone: '+91 9876543211',
          rating: 4.2,
          distance: 3.7,
          openHours: '9:00 AM - 9:00 PM',
          specialties: ['Animal Medicine', 'Human Medicine', 'First Aid'],
          medicines: ['Antibiotics', 'Pain Relievers', 'Vitamins'],
          pesticides: [],
          isOpen: true,
          coordinates: { lat: 30.9009, lng: 75.8572 }
        },
        {
          id: 'store_003',
          name: 'Veterinary Clinic & Store',
          type: 'veterinary',
          address: 'Ghumar Mandi Road',
          city: 'Ludhiana',
          state: 'Punjab',
          phone: '+91 9876543212',
          rating: 4.8,
          distance: 1.8,
          openHours: '7:00 AM - 7:00 PM',
          specialties: ['Cattle Medicine', 'Poultry Medicine', 'Vaccines'],
          medicines: ['Dewormers', 'Antibiotics', 'Vaccines'],
          pesticides: ['Tick Spray', 'Fly Repellent'],
          isOpen: true,
          coordinates: { lat: 30.9011, lng: 75.8574 }
        }
      ]

      const mockMedicines: Medicine[] = [
        {
          id: 'med_001',
          name: 'Neem Oil / नीम का तेल',
          type: 'pesticide',
          description: 'Natural organic pesticide for pest control',
          usage: 'Spray on affected plants during evening hours',
          dosage: '2-3 ml per liter of water',
          precautions: ['Avoid spraying in direct sunlight', 'Wear protective gear'],
          sideEffects: ['May cause skin irritation', 'Avoid contact with eyes'],
          price: 150,
          availability: 'high',
          stores: ['store_001', 'store_003']
        },
        {
          id: 'med_002',
          name: 'Imidacloprid 17.8% SL',
          type: 'pesticide',
          description: 'Systemic insecticide for sucking pests',
          usage: 'Foliar spray or soil application',
          dosage: '0.3-0.5 ml per liter of water',
          precautions: ['Highly toxic to bees', 'Use protective equipment'],
          sideEffects: ['Harmful if swallowed', 'May cause respiratory issues'],
          price: 280,
          availability: 'medium',
          stores: ['store_001']
        },
        {
          id: 'med_003',
          name: 'Cattle Dewormer / पशु कृमिनाशक',
          type: 'medicine',
          description: 'Broad spectrum deworming medicine for cattle',
          usage: 'Oral administration as per body weight',
          dosage: '1 tablet per 50 kg body weight',
          precautions: ['Consult veterinarian before use', 'Follow withdrawal period'],
          sideEffects: ['Temporary loss of appetite', 'Mild diarrhea'],
          price: 45,
          availability: 'high',
          stores: ['store_002', 'store_003']
        }
      ]

      setStores(mockStores)
      setMedicines(mockMedicines)
      setLoading(false)
    }, 1500)
  }

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === '' || store.type === selectedType
    return matchesSearch && matchesType
  })

  const getStoreTypeIcon = (type: string) => {
    switch (type) {
      case 'pharmacy': return <Stethoscope className="h-5 w-5 text-blue-600" />
      case 'agri_store': return <ShoppingCart className="h-5 w-5 text-green-600" />
      case 'veterinary': return <Star className="h-5 w-5 text-purple-600" />
      default: return <Info className="h-5 w-5 text-gray-600" />
    }
  }

  const getStoreTypeColor = (type: string) => {
    switch (type) {
      case 'pharmacy': return 'bg-blue-50 border-blue-200 text-blue-800'
      case 'agri_store': return 'bg-green-50 border-green-200 text-green-800'
      case 'veterinary': return 'bg-purple-50 border-purple-200 text-purple-800'
      default: return 'bg-gray-50 border-gray-200 text-gray-800'
    }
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

  const speakMedicineInfo = (medicine: Medicine) => {
    const info = `${medicine.name}. ${medicine.description}. Usage: ${medicine.usage}. Dosage: ${medicine.dosage}. Price: ${medicine.price} rupees.`
    speakText(info)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-xl border-b-4 border-pink-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg text-white hover:bg-white/20 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Stethoscope className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-white">Medical Query</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'hi' : 'en')}
                className="flex items-center space-x-2 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
              >
                <Languages className="h-4 w-4" />
                <span className="text-sm">{currentLanguage === 'en' ? 'हिंदी' : 'English'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-xl border-4 border-pink-200 p-6 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Filter className="h-5 w-5 text-pink-600" />
            <h3 className="text-lg font-semibold text-gray-900">Find Medical Stores & Medicines</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Stores/Medicines
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-pink-200 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-colors"
                  placeholder="Search stores or medicines..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Store Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-colors"
              >
                <option value="">All Types</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="agri_store">Agricultural Store</option>
                <option value="veterinary">Veterinary</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedType('')
                }}
                className="w-full px-4 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading medical stores and medicines...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Medical Stores */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <MapPin className="h-6 w-6 text-pink-600" />
                <span>Nearby Medical Stores</span>
              </h2>

              <div className="space-y-6">
                {filteredStores.map((store) => (
                  <div key={store.id} className="bg-white rounded-2xl shadow-lg border-2 border-pink-100 hover:border-pink-300 transition-all duration-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-3">
                        {getStoreTypeIcon(store.type)}
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{store.name}</h3>
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStoreTypeColor(store.type)}`}>
                            {store.type.replace('_', ' ').toUpperCase()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-gray-700">{store.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{store.address}, {store.city}</span>
                        <span className="text-pink-600 font-medium">({store.distance} km)</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{store.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{store.openHours}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          store.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {store.isOpen ? 'Open' : 'Closed'}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-2">
                        {store.specialties.map((specialty, index) => (
                          <span key={index} className="px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-800 rounded-full text-xs font-medium border border-pink-200">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 text-sm">
                        <Navigation className="h-4 w-4" />
                        <span>Directions</span>
                      </button>
                      <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 text-sm">
                        <Phone className="h-4 w-4" />
                        <span>Call</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medicines & Pesticides */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <ShoppingCart className="h-6 w-6 text-purple-600" />
                <span>Available Medicines & Pesticides</span>
              </h2>

              <div className="space-y-6">
                {medicines.map((medicine) => (
                  <div key={medicine.id} className="bg-white rounded-2xl shadow-lg border-2 border-purple-100 hover:border-purple-300 transition-all duration-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{medicine.name}</h3>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                          medicine.type === 'pesticide' ? 'bg-red-50 border-red-200 text-red-800' :
                          medicine.type === 'medicine' ? 'bg-blue-50 border-blue-200 text-blue-800' :
                          'bg-green-50 border-green-200 text-green-800'
                        }`}>
                          {medicine.type.toUpperCase()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-purple-600">₹{medicine.price}</span>
                        <button
                          onClick={() => speakMedicineInfo(medicine)}
                          disabled={isSpeaking}
                          className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 disabled:bg-gray-400 transition-all duration-200"
                        >
                          <Volume2 className={`h-4 w-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{medicine.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Usage:</h4>
                        <p className="text-sm text-gray-600">{medicine.usage}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Dosage:</h4>
                        <p className="text-sm text-gray-600">{medicine.dosage}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Precautions:</h4>
                      <ul className="space-y-1">
                        {medicine.precautions.map((precaution, index) => (
                          <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                            <AlertTriangle className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <span>{precaution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Availability:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          medicine.availability === 'high' ? 'bg-green-100 text-green-800' :
                          medicine.availability === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {medicine.availability.toUpperCase()}
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedMedicine(medicine)}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Medicine Details Modal */}
        {selectedMedicine && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto border-4 border-purple-300">
              <div className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{selectedMedicine.name}</h3>
                  <button
                    onClick={() => setSelectedMedicine(null)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Side Effects:</h4>
                    <ul className="space-y-1">
                      {selectedMedicine.sideEffects.map((effect, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <Info className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Available at:</h4>
                    <div className="space-y-2">
                      {selectedMedicine.stores.map((storeId) => {
                        const store = stores.find(s => s.id === storeId)
                        return store ? (
                          <div key={storeId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium">{store.name}</span>
                            <span className="text-sm text-gray-600">{store.distance} km</span>
                          </div>
                        ) : null
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

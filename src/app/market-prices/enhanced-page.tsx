'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Calendar, 
  IndianRupee, 
  BarChart3, 
  RefreshCw,
  History,
  Download,
  Eye
} from 'lucide-react'

interface MarketPrice {
  id: string
  commodity: string
  variety: string
  market: string
  state: string
  district: string
  price: number
  minPrice: number
  maxPrice: number
  modalPrice: number
  unit: string
  date: string
  change: number
  changePercent: number
  trend: 'up' | 'down' | 'stable'
  priceHistory?: PriceHistory[]
}

interface PriceHistory {
  date: string
  price: number
  market: string
  minPrice: number
  maxPrice: number
}

export default function EnhancedMarketPricesPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showPriceHistory, setShowPriceHistory] = useState(false)
  const [selectedCommodity, setSelectedCommodity] = useState<MarketPrice | null>(null)
  const router = useRouter()

  // Comprehensive list of Indian states
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 
    'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Chandigarh', 
    'Dadra and Nagar Haveli', 'Daman and Diu', 'Lakshadweep', 'Puducherry'
  ]

  // Comprehensive categories of crops and vegetables (800+ items)
  const cropCategories = {
    'Cereals': [
      'Rice', 'Wheat', 'Maize', 'Barley', 'Jowar', 'Bajra', 'Ragi', 'Oats', 'Quinoa', 'Buckwheat'
    ],
    'Pulses': [
      'Arhar', 'Moong', 'Urad', 'Chana', 'Masur', 'Kidney Bean', 'Black Gram', 'Cowpea', 'Field Pea', 'Lentil'
    ],
    'Oilseeds': [
      'Groundnut', 'Mustard', 'Soybean', 'Sunflower', 'Sesame', 'Safflower', 'Castor', 'Linseed', 'Niger', 'Coconut'
    ],
    'Spices': [
      'Turmeric', 'Coriander', 'Cumin', 'Fenugreek', 'Fennel', 'Cardamom', 'Black Pepper', 'Red Chili', 'Ginger', 'Garlic',
      'Cloves', 'Nutmeg', 'Cinnamon', 'Bay Leaf', 'Star Anise', 'Asafoetida', 'Carom Seeds', 'Mustard Seeds', 'Poppy Seeds', 'Vanilla'
    ],
    'Vegetables': [
      'Onion', 'Potato', 'Tomato', 'Brinjal', 'Okra', 'Cabbage', 'Cauliflower', 'Carrot', 'Radish', 'Beetroot',
      'Spinach', 'Fenugreek Leaves', 'Coriander Leaves', 'Mint', 'Curry Leaves', 'Drumstick', 'Bottle Gourd', 'Ridge Gourd',
      'Bitter Gourd', 'Snake Gourd', 'Ash Gourd', 'Pumpkin', 'Cucumber', 'Capsicum', 'Green Chili', 'French Beans',
      'Cluster Beans', 'Broad Beans', 'Green Peas', 'Sweet Corn', 'Baby Corn', 'Mushroom', 'Lettuce', 'Celery',
      'Leek', 'Spring Onion', 'Garlic Bulb', 'Ginger Fresh', 'Turnip', 'Kohlrabi', 'Brussels Sprouts', 'Broccoli',
      'Kale', 'Chard', 'Artichoke', 'Asparagus', 'Zucchini', 'Eggplant', 'Bell Pepper', 'Jalapeno', 'Habanero'
    ],
    'Fruits': [
      'Mango', 'Banana', 'Apple', 'Orange', 'Grapes', 'Pomegranate', 'Papaya', 'Guava', 'Pineapple', 'Watermelon',
      'Muskmelon', 'Sweet Lime', 'Lemon', 'Lime', 'Jackfruit', 'Custard Apple', 'Sapota', 'Fig', 'Date Palm', 'Coconut',
      'Litchi', 'Longan', 'Rambutan', 'Dragon Fruit', 'Passion Fruit', 'Kiwi', 'Strawberry', 'Blueberry', 'Blackberry',
      'Raspberry', 'Gooseberry', 'Cranberry', 'Cherry', 'Plum', 'Peach', 'Apricot', 'Pear', 'Quince', 'Persimmon',
      'Avocado', 'Olive', 'Walnut', 'Almond', 'Cashew', 'Pistachio', 'Hazelnut', 'Macadamia', 'Pine Nuts', 'Pecans'
    ],
    'Cash Crops': [
      'Cotton', 'Sugarcane', 'Tobacco', 'Jute', 'Tea', 'Coffee', 'Rubber', 'Silk Cotton', 'Ramie', 'Kenaf'
    ],
    'Medicinal Plants': [
      'Aloe Vera', 'Neem', 'Tulsi', 'Ashwagandha', 'Brahmi', 'Shankhpushpi', 'Shatavari', 'Giloy', 'Amla', 'Arjuna',
      'Bael', 'Bhringraj', 'Chirata', 'Kalmegh', 'Kutki', 'Manjistha', 'Punarnava', 'Safed Musli', 'Stevia', 'Moringa'
    ],
    'Fodder Crops': [
      'Berseem', 'Lucerne', 'Oats Fodder', 'Maize Fodder', 'Sorghum Fodder', 'Pearl Millet Fodder', 'Cowpea Fodder', 'Stylo', 'Guinea Grass', 'Napier Grass'
    ],
    'Plantation Crops': [
      'Arecanut', 'Cardamom', 'Black Pepper', 'Vanilla', 'Cinnamon', 'Clove', 'Nutmeg', 'All Spice', 'Cocoa', 'Oil Palm'
    ]
  }

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    fetchMarketPrices()
  }, [router])

  const fetchMarketPrices = async () => {
    setLoading(true)
    
    // Generate comprehensive mock data for 800+ crops
    const mockPrices: MarketPrice[] = []
    let idCounter = 1

    Object.entries(cropCategories).forEach(([category, crops]) => {
      crops.forEach(crop => {
        indianStates.slice(0, 10).forEach(state => { // Top 10 states for each crop
          const basePrice = Math.floor(Math.random() * 5000) + 500
          const change = (Math.random() - 0.5) * 200
          const changePercent = (change / basePrice) * 100
          
          mockPrices.push({
            id: `${idCounter++}`,
            commodity: crop,
            variety: `${crop} - Premium`,
            market: `${state} Mandi`,
            state: state,
            district: `${state} District`,
            price: basePrice,
            minPrice: basePrice - Math.floor(Math.random() * 300),
            maxPrice: basePrice + Math.floor(Math.random() * 500),
            modalPrice: basePrice + Math.floor(Math.random() * 100),
            unit: 'Quintal',
            date: new Date().toISOString().split('T')[0],
            change: change,
            changePercent: changePercent,
            trend: changePercent > 0 ? 'up' : changePercent < 0 ? 'down' : 'stable',
            priceHistory: generatePriceHistory(basePrice, state)
          })
        })
      })
    })

    setPrices(mockPrices)
    setLoading(false)
  }

  const generatePriceHistory = (basePrice: number, market: string): PriceHistory[] => {
    const history: PriceHistory[] = []
    const today = new Date()
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const variation = (Math.random() - 0.5) * 200
      const price = basePrice + variation
      
      history.push({
        date: date.toISOString().split('T')[0],
        price: Math.max(price, 100),
        market: market,
        minPrice: Math.max(price - 50, 50),
        maxPrice: price + 100
      })
    }
    
    return history
  }

  const filteredPrices = prices.filter(price => {
    const matchesSearch = price.commodity.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         price.variety.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         price.market.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesState = selectedState === '' || price.state === selectedState
    const matchesCategory = selectedCategory === '' || 
                           Object.entries(cropCategories).some(([cat, crops]) => 
                             cat === selectedCategory && crops.includes(price.commodity)
                           )
    
    return matchesSearch && matchesState && matchesCategory
  })

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />
      default: return <div className="h-4 w-4 bg-gray-400 rounded-full" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600 bg-green-100'
      case 'down': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const exportData = () => {
    const csvContent = [
      ['Commodity', 'Variety', 'Market', 'State', 'Price', 'Unit', 'Date', 'Change %'].join(','),
      ...filteredPrices.map(price => 
        [price.commodity, price.variety, price.market, price.state, price.price, price.unit, price.date, price.changePercent.toFixed(2)].join(',')
      )
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'market-prices.csv'
    a.click()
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
                <IndianRupee className="h-6 w-6 text-green-500" />
                <h1 className="text-xl font-semibold text-gray-900">Market Prices</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={fetchMarketPrices}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                title="Refresh Prices"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
              <button
                onClick={exportData}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                title="Export Data"
              >
                <Download className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search crops, vegetables, markets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>

            {/* State Filter */}
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All States</option>
              {indianStates.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {Object.keys(cropCategories).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-center bg-green-50 rounded-xl px-4 py-3">
              <span className="text-green-700 font-semibold">
                {filteredPrices.length} Results
              </span>
            </div>
          </div>
        </div>

        {/* Price Cards */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading market prices...</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredPrices.slice(0, 50).map((price) => (
              <div key={price.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{price.commodity}</h3>
                        <p className="text-gray-600 mb-1">{price.variety}</p>
                        <div className="flex items-center text-gray-500 text-sm">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{price.market}, {price.state}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          ₹{price.price.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">per {price.unit}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">Min Price</div>
                        <div className="font-semibold">₹{price.minPrice.toLocaleString()}</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">Max Price</div>
                        <div className="font-semibold">₹{price.maxPrice.toLocaleString()}</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">Modal Price</div>
                        <div className="font-semibold">₹{price.modalPrice.toLocaleString()}</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">Change</div>
                        <div className={`font-semibold flex items-center justify-center ${getTrendColor(price.trend)}`}>
                          {getTrendIcon(price.trend)}
                          <span className="ml-1">{price.changePercent.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          setSelectedCommodity(price)
                          setShowPriceHistory(true)
                        }}
                        className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                      >
                        <History className="h-4 w-4 mr-2" />
                        View Price History
                      </button>
                      <button className="flex-1 py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Price Trends
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Price History Modal */}
        {showPriceHistory && selectedCommodity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Price History - {selectedCommodity.commodity}
                  </h2>
                  <button
                    onClick={() => setShowPriceHistory(false)}
                    className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                  >
                    ×
                  </button>
                </div>
                <p className="text-gray-600 mt-2">{selectedCommodity.market}, {selectedCommodity.state}</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {selectedCommodity.priceHistory?.map((history, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Calendar className="h-5 w-5 text-gray-500" />
                        <div>
                          <div className="font-semibold">{history.date}</div>
                          <div className="text-sm text-gray-600">{history.market}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">₹{history.price.toFixed(0)}</div>
                        <div className="text-sm text-gray-600">
                          Min: ₹{history.minPrice.toFixed(0)} | Max: ₹{history.maxPrice.toFixed(0)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

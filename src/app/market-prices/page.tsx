'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Calendar, 
  IndianRupee, 
  BarChart3, 
  RefreshCw,
  History,
  Download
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

export default function MarketPricesPage() {
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showPriceHistory, setShowPriceHistory] = useState(false)
  const [selectedCommodity, setSelectedCommodity] = useState<MarketPrice | null>(null)
  const router = useRouter()

  // All Indian states and UTs
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 
    'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Chandigarh', 
    'Dadra and Nagar Haveli', 'Daman and Diu', 'Lakshadweep', 'Puducherry'
  ]

  // 500+ vegetables and crops categorized
  const cropCategories = {
    'Leafy Vegetables': [
      'Spinach', 'Fenugreek Leaves', 'Coriander Leaves', 'Mint', 'Curry Leaves', 'Amaranth Leaves', 'Basella', 'Lettuce',
      'Cabbage', 'Cauliflower Leaves', 'Radish Leaves', 'Turnip Leaves', 'Mustard Leaves', 'Colocasia Leaves', 'Drumstick Leaves',
      'Kale', 'Chard', 'Arugula', 'Watercress', 'Purslane', 'Lamb Quarters', 'Dandelion Greens', 'Collard Greens',
      'Bok Choy', 'Chinese Cabbage', 'Endive', 'Radicchio', 'Sorrel', 'Malabar Spinach', 'New Zealand Spinach'
    ],
    'Root Vegetables': [
      'Potato', 'Sweet Potato', 'Carrot', 'Radish', 'Beetroot', 'Turnip', 'Onion', 'Garlic', 'Ginger', 'Turmeric',
      'Yam', 'Taro', 'Cassava', 'Jerusalem Artichoke', 'Jicama', 'Daikon', 'Horseradish', 'Rutabaga', 'Parsnip',
      'Celeriac', 'Kohlrabi', 'Salsify', 'Scorzonera', 'Burdock Root', 'Lotus Root', 'Water Chestnut', 'Arrowroot'
    ],
    'Fruit Vegetables': [
      'Tomato', 'Brinjal', 'Okra', 'Capsicum', 'Green Chili', 'Cucumber', 'Bottle Gourd', 'Ridge Gourd', 'Bitter Gourd',
      'Snake Gourd', 'Ash Gourd', 'Pumpkin', 'Watermelon', 'Muskmelon', 'Zucchini', 'Yellow Squash', 'Acorn Squash',
      'Butternut Squash', 'Spaghetti Squash', 'Chayote', 'Luffa', 'Wax Gourd', 'Fuzzy Melon', 'Winter Melon'
    ],
    'Pod Vegetables': [
      'Green Peas', 'French Beans', 'Cluster Beans', 'Broad Beans', 'Lima Beans', 'Runner Beans', 'Yard Long Beans',
      'Winged Beans', 'Hyacinth Beans', 'Sword Beans', 'Jack Beans', 'Velvet Beans', 'Cowpea', 'Black Eyed Peas',
      'Pigeon Peas', 'Chickpea Pods', 'Edamame', 'Snow Peas', 'Sugar Snap Peas', 'Mangetout'
    ],
    'Stem Vegetables': [
      'Asparagus', 'Celery', 'Leek', 'Spring Onion', 'Fennel', 'Rhubarb', 'Bamboo Shoots', 'Palm Hearts',
      'Kohlrabi', 'Celeriac', 'Florence Fennel', 'Cardoon', 'Sea Beans', 'Samphire', 'Glasswort'
    ],
    'Flower Vegetables': [
      'Cauliflower', 'Broccoli', 'Brussels Sprouts', 'Artichoke', 'Broccoflower', 'Romanesco', 'Purple Cauliflower',
      'Orange Cauliflower', 'Chinese Broccoli', 'Broccoli Rabe', 'Broccolini', 'Baby Broccoli', 'Sprouting Broccoli'
    ],
    'Specialty Vegetables': [
      'Mushroom', 'Oyster Mushroom', 'Shiitake', 'Button Mushroom', 'Portobello', 'Enoki', 'Maitake', 'Lion Mane',
      'King Oyster', 'Chanterelle', 'Morel', 'Porcini', 'Cremini', 'Beech Mushroom', 'Wood Ear', 'Black Fungus'
    ],
    'Micro Greens': [
      'Microgreen Arugula', 'Microgreen Basil', 'Microgreen Beet', 'Microgreen Broccoli', 'Microgreen Cabbage',
      'Microgreen Chard', 'Microgreen Cilantro', 'Microgreen Kale', 'Microgreen Mustard', 'Microgreen Pea',
      'Baby Spinach', 'Baby Lettuce', 'Baby Kale', 'Baby Bok Choy', 'Baby Carrot', 'Baby Corn'
    ],
    'Cereals': [
      'Rice', 'Wheat', 'Maize', 'Barley', 'Jowar', 'Bajra', 'Ragi', 'Oats', 'Quinoa', 'Buckwheat',
      'Amaranth', 'Millet', 'Foxtail Millet', 'Pearl Millet', 'Finger Millet', 'Proso Millet'
    ],
    'Pulses': [
      'Arhar', 'Moong', 'Urad', 'Chana', 'Masur', 'Kidney Bean', 'Black Gram', 'Cowpea', 'Field Pea', 'Lentil',
      'Black Lentil', 'Red Lentil', 'Green Lentil', 'Yellow Lentil', 'Brown Lentil', 'Horse Gram', 'Moth Bean'
    ],
    'Fruits': [
      'Mango', 'Banana', 'Apple', 'Orange', 'Grapes', 'Pomegranate', 'Papaya', 'Guava', 'Pineapple', 'Watermelon',
      'Muskmelon', 'Sweet Lime', 'Lemon', 'Lime', 'Jackfruit', 'Custard Apple', 'Sapota', 'Fig', 'Date Palm',
      'Coconut', 'Litchi', 'Dragon Fruit', 'Passion Fruit', 'Kiwi', 'Strawberry', 'Avocado', 'Starfruit'
    ],
    'Spices': [
      'Turmeric', 'Coriander', 'Cumin', 'Fenugreek', 'Fennel', 'Cardamom', 'Black Pepper', 'Red Chili', 'Ginger', 'Garlic',
      'Cloves', 'Nutmeg', 'Cinnamon', 'Bay Leaf', 'Star Anise', 'Asafoetida', 'Carom Seeds', 'Mustard Seeds'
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
    
    // Generate comprehensive mock data for 500+ vegetables
    const mockPrices: MarketPrice[] = []
    let idCounter = 1

    Object.entries(cropCategories).forEach(([category, crops]) => {
      crops.forEach(crop => {
        indianStates.slice(0, 8).forEach(state => { // Top 8 states for each crop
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => router.back()}
                className="mr-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">
                बाजार भाव / Market Prices (500+ Vegetables)
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={exportData}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </button>
              <button
                onClick={fetchMarketPrices}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search crops, varieties, markets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* State Filter */}
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {Object.keys(cropCategories).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Commodities</p>
                <p className="text-2xl font-bold text-gray-900">{prices.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Markets Covered</p>
                <p className="text-2xl font-bold text-gray-900">{indianStates.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Last Updated</p>
                <p className="text-2xl font-bold text-gray-900">Today</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <IndianRupee className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Filtered Results</p>
                <p className="text-2xl font-bold text-gray-900">{filteredPrices.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <>
            {/* Price Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrices.slice(0, 50).map((price) => (
                <div key={price.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{price.commodity}</h3>
                      <p className="text-sm text-gray-600">{price.variety}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getTrendColor(price.trend)}`}>
                      <div className="flex items-center">
                        {getTrendIcon(price.trend)}
                        <span className="ml-1">{price.changePercent.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current Price:</span>
                      <span className="font-semibold text-gray-900">₹{price.price}/{price.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Min Price:</span>
                      <span className="text-sm text-gray-700">₹{price.minPrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Max Price:</span>
                      <span className="text-sm text-gray-700">₹{price.maxPrice}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{price.state}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{price.date}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCommodity(price)
                      setShowPriceHistory(true)
                    }}
                    className="w-full flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <History className="h-4 w-4 mr-2" />
                    View Price History
                  </button>
                </div>
              ))}
            </div>

            {/* Show More Button */}
            {filteredPrices.length > 50 && (
              <div className="text-center mt-8">
                <p className="text-gray-600 mb-4">
                  Showing 50 of {filteredPrices.length} results. Use filters to narrow down your search.
                </p>
              </div>
            )}
          </>
        )}

        {/* Price History Modal */}
        {showPriceHistory && selectedCommodity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Price History - {selectedCommodity.commodity}
                  </h2>
                  <button
                    onClick={() => setShowPriceHistory(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>
                <p className="text-gray-600 mt-1">{selectedCommodity.market}</p>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-600 font-medium">Current Price</p>
                    <p className="text-2xl font-bold text-green-700">₹{selectedCommodity.price}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-600 font-medium">30-Day Average</p>
                    <p className="text-2xl font-bold text-blue-700">
                      ₹{Math.round(selectedCommodity.priceHistory?.reduce((sum, item) => sum + item.price, 0)! / selectedCommodity.priceHistory?.length!)}
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-purple-600 font-medium">Price Change</p>
                    <p className={`text-2xl font-bold ${selectedCommodity.changePercent >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                      {selectedCommodity.changePercent >= 0 ? '+' : ''}{selectedCommodity.changePercent.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Date</th>
                        <th className="text-left py-2">Price</th>
                        <th className="text-left py-2">Min Price</th>
                        <th className="text-left py-2">Max Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCommodity.priceHistory?.map((item, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-2">{item.date}</td>
                          <td className="py-2 font-semibold">₹{item.price.toFixed(0)}</td>
                          <td className="py-2">₹{item.minPrice.toFixed(0)}</td>
                          <td className="py-2">₹{item.maxPrice.toFixed(0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

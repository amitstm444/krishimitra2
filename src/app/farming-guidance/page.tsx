'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  Calendar, 
  TrendingUp, 
  Sprout,
  IndianRupee,
  ThermometerSun,
  Droplets,
  Sun,
  Snowflake,
  Leaf,
  Download,
  Star,
  MapPin,
  Clock,
  DollarSign
} from 'lucide-react'

interface CropInfo {
  name: string
  nameHindi: string
  season: string
  sowingMonth: string[]
  harvestMonth: string[]
  profitPotential: 'High' | 'Medium' | 'Low'
  investmentRequired: string
  expectedReturn: string
  soilType: string[]
  waterRequirement: 'High' | 'Medium' | 'Low'
  marketDemand: 'High' | 'Medium' | 'Low'
  tips: string[]
}

const monthlyGuide: CropInfo[] = [
  {
    name: 'Wheat',
    nameHindi: 'गेहूं',
    season: 'Rabi',
    sowingMonth: ['November', 'December'],
    harvestMonth: ['April', 'May'],
    profitPotential: 'High',
    investmentRequired: '₹25,000-30,000 per acre',
    expectedReturn: '₹45,000-55,000 per acre',
    soilType: ['Loamy', 'Clay Loam'],
    waterRequirement: 'Medium',
    marketDemand: 'High',
    tips: [
      'Use certified seeds for better yield',
      'Apply balanced fertilizers',
      'Monitor for rust diseases',
      'Harvest at proper moisture content'
    ]
  },
  {
    name: 'Rice',
    nameHindi: 'चावल',
    season: 'Kharif',
    sowingMonth: ['June', 'July'],
    harvestMonth: ['October', 'November'],
    profitPotential: 'High',
    investmentRequired: '₹30,000-35,000 per acre',
    expectedReturn: '₹50,000-65,000 per acre',
    soilType: ['Clay', 'Clay Loam'],
    waterRequirement: 'High',
    marketDemand: 'High',
    tips: [
      'Maintain proper water levels',
      'Use disease-resistant varieties',
      'Apply organic matter regularly',
      'Control weeds effectively'
    ]
  },
  {
    name: 'Tomato',
    nameHindi: 'टमाटर',
    season: 'All Season',
    sowingMonth: ['January', 'February', 'June', 'July'],
    harvestMonth: ['April', 'May', 'October', 'November'],
    profitPotential: 'High',
    investmentRequired: '₹40,000-50,000 per acre',
    expectedReturn: '₹80,000-120,000 per acre',
    soilType: ['Loamy', 'Sandy Loam'],
    waterRequirement: 'Medium',
    marketDemand: 'High',
    tips: [
      'Use drip irrigation for water efficiency',
      'Stake plants for better support',
      'Regular pruning increases yield',
      'Monitor for blight diseases'
    ]
  },
  {
    name: 'Onion',
    nameHindi: 'प्याज',
    season: 'Rabi',
    sowingMonth: ['October', 'November'],
    harvestMonth: ['March', 'April'],
    profitPotential: 'High',
    investmentRequired: '₹35,000-40,000 per acre',
    expectedReturn: '₹70,000-100,000 per acre',
    soilType: ['Sandy Loam', 'Loamy'],
    waterRequirement: 'Medium',
    marketDemand: 'High',
    tips: [
      'Choose appropriate varieties for season',
      'Maintain proper spacing',
      'Control thrips and other pests',
      'Cure bulbs properly after harvest'
    ]
  },
  {
    name: 'Sugarcane',
    nameHindi: 'गन्ना',
    season: 'Annual',
    sowingMonth: ['February', 'March', 'October'],
    harvestMonth: ['December', 'January', 'February'],
    profitPotential: 'High',
    investmentRequired: '₹50,000-60,000 per acre',
    expectedReturn: '₹90,000-130,000 per acre',
    soilType: ['Clay Loam', 'Loamy'],
    waterRequirement: 'High',
    marketDemand: 'High',
    tips: [
      'Use healthy seed cane',
      'Apply adequate organic matter',
      'Maintain proper irrigation schedule',
      'Control borers and other pests'
    ]
  }
]

const seasons = [
  { name: 'Kharif', icon: Sun, color: 'text-orange-600', months: 'June - October' },
  { name: 'Rabi', icon: Snowflake, color: 'text-blue-600', months: 'November - April' },
  { name: 'Zaid', icon: Leaf, color: 'text-green-600', months: 'March - June' }
]

export default function FarmingGuidancePage() {
  const [crops, setCrops] = useState<CropInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSeason, setSelectedSeason] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedCrop, setSelectedCrop] = useState<CropInfo | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const router = useRouter()

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    
    // Generate comprehensive crop data
    const generateCrops = () => {
      const additionalCrops = [
        'Cotton', 'Maize', 'Soybean', 'Groundnut', 'Mustard', 'Barley', 'Gram', 'Pea',
        'Potato', 'Cabbage', 'Cauliflower', 'Carrot', 'Radish', 'Spinach', 'Fenugreek',
        'Coriander', 'Cumin', 'Turmeric', 'Ginger', 'Chili', 'Brinjal', 'Okra', 'Cucumber'
      ]
      
      const allCrops = [...monthlyGuide]
      
      additionalCrops.forEach((crop, index) => {
        const seasons = ['Kharif', 'Rabi', 'Zaid']
        const season = seasons[index % 3]
        const sowingMonths = season === 'Kharif' ? ['June', 'July'] : 
                           season === 'Rabi' ? ['November', 'December'] : ['March', 'April']
        const harvestMonths = season === 'Kharif' ? ['October', 'November'] : 
                            season === 'Rabi' ? ['April', 'May'] : ['June', 'July']
        
        allCrops.push({
          name: crop,
          nameHindi: `${crop} (हिंदी)`,
          season,
          sowingMonth: sowingMonths,
          harvestMonth: harvestMonths,
          profitPotential: ['High', 'Medium', 'Low'][index % 3] as 'High' | 'Medium' | 'Low',
          investmentRequired: `₹${(Math.random() * 30 + 20).toFixed(0)},000-${(Math.random() * 20 + 40).toFixed(0)},000 per acre`,
          expectedReturn: `₹${(Math.random() * 50 + 50).toFixed(0)},000-${(Math.random() * 50 + 80).toFixed(0)},000 per acre`,
          soilType: ['Loamy', 'Clay Loam', 'Sandy Loam'][Math.floor(Math.random() * 3)] ? ['Loamy', 'Clay Loam'] : ['Sandy Loam', 'Clay'],
          waterRequirement: ['High', 'Medium', 'Low'][index % 3] as 'High' | 'Medium' | 'Low',
          marketDemand: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)] as 'High' | 'Medium' | 'Low',
          tips: [
            `Use quality seeds for ${crop.toLowerCase()}`,
            `Monitor weather conditions regularly`,
            `Apply balanced nutrition`,
            `Practice integrated pest management`
          ]
        })
      })
      
      return allCrops
    }
    
    setTimeout(() => {
      setCrops(generateCrops())
      setLoading(false)
    }, 1000)
  }, [router])

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         crop.nameHindi.includes(searchQuery)
    const matchesSeason = selectedSeason === '' || crop.season === selectedSeason
    const matchesMonth = selectedMonth === '' || 
                        crop.sowingMonth.includes(selectedMonth) || 
                        crop.harvestMonth.includes(selectedMonth)
    
    return matchesSearch && matchesSeason && matchesMonth
  })

  const getProfitColor = (profit: string) => {
    switch (profit) {
      case 'High': return 'bg-green-100 text-green-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getWaterColor = (water: string) => {
    switch (water) {
      case 'High': return 'text-blue-600'
      case 'Medium': return 'text-yellow-600'
      case 'Low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const exportToCSV = () => {
    const headers = ['Crop Name', 'Season', 'Sowing Months', 'Harvest Months', 'Profit Potential', 'Investment', 'Expected Return']
    const csvContent = [
      headers.join(','),
      ...filteredCrops.map(crop => [
        `"${crop.name}"`,
        `"${crop.season}"`,
        `"${crop.sowingMonth.join(', ')}"`,
        `"${crop.harvestMonth.join(', ')}"`,
        `"${crop.profitPotential}"`,
        `"${crop.investmentRequired}"`,
        `"${crop.expectedReturn}"`
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `farming_guide_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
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
                कृषि मार्गदर्शन / Farming Guidance
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Seasonal Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {seasons.map((season) => (
            <div key={season.name} className="bg-white rounded-xl shadow-sm p-6 border-2 border-green-200">
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-full bg-gray-100`}>
                  <season.icon className={`h-6 w-6 ${season.color}`} />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{season.name} Season</h3>
                  <p className="text-sm text-gray-600">{season.months}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                {season.name === 'Kharif' && 'Monsoon crops - Rice, Cotton, Sugarcane, Maize'}
                {season.name === 'Rabi' && 'Winter crops - Wheat, Barley, Peas, Gram'}
                {season.name === 'Zaid' && 'Summer crops - Watermelon, Cucumber, Fodder'}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Search & Filter Crops</h2>
            <button
              onClick={exportToCSV}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Guide
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search crops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Seasons</option>
              <option value="Kharif">Kharif</option>
              <option value="Rabi">Rabi</option>
              <option value="Zaid">Zaid</option>
            </select>

            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Months</option>
              {months.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>

            <div className="text-sm text-gray-600 flex items-center">
              <Sprout className="h-4 w-4 mr-1" />
              {filteredCrops.length} crops found
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCrops.map((crop, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-2 border-green-100 hover:border-green-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{crop.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{crop.nameHindi}</p>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {crop.season}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getProfitColor(crop.profitPotential)}`}>
                        {crop.profitPotential} Profit
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Sow: {crop.sowingMonth.join(', ')}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Harvest: {crop.harvestMonth.join(', ')}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Droplets className={`h-4 w-4 mr-2 ${getWaterColor(crop.waterRequirement)}`} />
                    <span>{crop.waterRequirement} Water Need</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="truncate">{crop.investmentRequired}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedCrop(crop)
                    setShowDetails(true)
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Star className="h-4 w-4 mr-2" />
                  View Complete Guide
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Modal */}
        {showDetails && selectedCrop && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selectedCrop.name}</h2>
                    <p className="text-gray-600 mt-1">{selectedCrop.nameHindi}</p>
                  </div>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Cultivation Details</h3>
                    <div className="space-y-2">
                      <p><strong>Season:</strong> {selectedCrop.season}</p>
                      <p><strong>Sowing Months:</strong> {selectedCrop.sowingMonth.join(', ')}</p>
                      <p><strong>Harvest Months:</strong> {selectedCrop.harvestMonth.join(', ')}</p>
                      <p><strong>Soil Type:</strong> {selectedCrop.soilType.join(', ')}</p>
                      <p><strong>Water Requirement:</strong> {selectedCrop.waterRequirement}</p>
                      <p><strong>Market Demand:</strong> {selectedCrop.marketDemand}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Financial Analysis</h3>
                    <div className="space-y-2">
                      <p><strong>Investment Required:</strong> {selectedCrop.investmentRequired}</p>
                      <p><strong>Expected Return:</strong> {selectedCrop.expectedReturn}</p>
                      <p><strong>Profit Potential:</strong> 
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${getProfitColor(selectedCrop.profitPotential)}`}>
                          {selectedCrop.profitPotential}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Expert Tips</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {selectedCrop.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

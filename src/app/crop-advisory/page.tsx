'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowLeft, Sprout, MapPin, Calendar, Droplets, ThermometerSun, Mic, Volume2, MicOff, Languages, Search, X } from 'lucide-react'

interface CropRecommendation {
  cropId: string
  name: string
  confidence: number
  sowingWindow: string
  expectedYield: string
  waterRequirement: string
  fertilizers: string[]
  pesticides: string[]
  marketPrice: string
  reasons: string[]
}

export default function CropAdvisory() {
  const [soilType, setSoilType] = useState('')
  const [soilPH, setSoilPH] = useState('')
  const [previousCrops, setPreviousCrops] = useState('')
  const [farmSize, setFarmSize] = useState('')
  const [currentMonth, setCurrentMonth] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [user, setUser] = useState<any>(null)
  const [isListening, setIsListening] = useState(false)
  const [userLocation, setUserLocation] = useState<string>('Detecting...')
  const [currentCropImage, setCurrentCropImage] = useState(0)
  const [currentWeatherImage, setCurrentWeatherImage] = useState(0)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi'>('hi')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [allCrops, setAllCrops] = useState<CropRecommendation[]>([])
  const [filteredCrops, setFilteredCrops] = useState<CropRecommendation[]>([])
  const router = useRouter()

  useEffect(() => {
    const userDataStr = localStorage.getItem('krishimitra_user')
    if (!userDataStr) {
      router.push('/')
      return
    }
    const userData = JSON.parse(userDataStr)
    setUser(userData)
    
    // Get user's location from stored data or live location
    if (userData.location) {
      const locationStr = userData.location.city ? 
        `${userData.location.city}, ${userData.location.state}` : 
        'Location Available'
      setUserLocation(locationStr)
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          try {
            // Simple reverse geocoding fallback
            setUserLocation(`${latitude.toFixed(2)}, ${longitude.toFixed(2)}`)
          } catch {
            setUserLocation('Location Available')
          }
        },
        () => {
          setUserLocation('Enable Location Access')
        }
      )
    }
  }, [router])

  // Initialize comprehensive crop database
  useEffect(() => {
    const comprehensiveCrops: CropRecommendation[] = [
      {
        cropId: 'wheat',
        name: 'Wheat / गेहूं',
        confidence: 0.95,
        sowingWindow: 'October - December',
        expectedYield: '35-45 quintals/hectare',
        waterRequirement: 'Medium (450-650mm)',
        fertilizers: ['NPK 12:32:16', 'Urea', 'DAP', 'Zinc Sulphate'],
        pesticides: ['Chlorpyrifos', 'Imidacloprid', 'Propiconazole'],
        marketPrice: '₹2,100-2,400/quintal',
        reasons: ['Best for alluvial soil', 'Winter season crop', 'High market demand', 'Good storage life']
      },
      {
        cropId: 'rice',
        name: 'Basmati Rice / बासमती चावल',
        confidence: 0.93,
        sowingWindow: 'June - July',
        expectedYield: '45-60 quintals/hectare',
        waterRequirement: 'High (1200-1500mm)',
        fertilizers: ['NPK 10:26:26', 'Urea', 'Potash', 'Organic Compost'],
        pesticides: ['Carbofuran', 'Tricyclazole', 'Isoprothiolane'],
        marketPrice: '₹3,500-4,200/quintal',
        reasons: ['Premium quality rice', 'Export potential', 'High market value', 'Suitable for monsoon']
      },
      {
        cropId: 'cotton',
        name: 'Bt Cotton / बीटी कपास',
        confidence: 0.90,
        sowingWindow: 'April - June',
        expectedYield: '18-25 quintals/hectare',
        waterRequirement: 'Medium (500-800mm)',
        fertilizers: ['NPK 17:17:17', 'Urea', 'SSP', 'Boron'],
        pesticides: ['Emamectin Benzoate', 'Spinosad', 'Imidacloprid'],
        marketPrice: '₹5,800-6,500/quintal',
        reasons: ['Best for black soil', 'High fiber quality', 'Good market demand', 'Pest resistant variety']
      },
      {
        cropId: 'maize',
        name: 'Hybrid Maize / संकर मक्का',
        confidence: 0.88,
        sowingWindow: 'June - July',
        expectedYield: '35-50 quintals/hectare',
        waterRequirement: 'Medium (500-750mm)',
        fertilizers: ['NPK 12:32:16', 'Urea', 'Zinc Sulphate', 'Boron'],
        pesticides: ['Atrazine', 'Chlorpyrifos', 'Carbendazim'],
        marketPrice: '₹1,900-2,200/quintal',
        reasons: ['Versatile crop', 'Good for food and feed', 'Mechanized farming', 'Multiple uses']
      },
      {
        cropId: 'soybean',
        name: 'Soybean / सोयाबीन',
        confidence: 0.85,
        sowingWindow: 'June - July',
        expectedYield: '20-30 quintals/hectare',
        waterRequirement: 'Medium (450-700mm)',
        fertilizers: ['NPK 10:26:26', 'Phosphorus', 'Potash'],
        pesticides: ['Chlorpyrifos', 'Quinalphos', 'Triazophos'],
        marketPrice: '₹4,000-4,500/quintal',
        reasons: ['High protein content', 'Oil extraction', 'Nitrogen fixation', 'Good market demand']
      },
      {
        cropId: 'groundnut',
        name: 'Groundnut / मूंगफली',
        confidence: 0.82,
        sowingWindow: 'April - June',
        expectedYield: '22-30 quintals/hectare',
        waterRequirement: 'Medium (500-700mm)',
        fertilizers: ['NPK 20:20:0', 'Gypsum', 'Calcium', 'Sulphur'],
        pesticides: ['Chlorpyrifos', 'Triazophos', 'Carbendazim'],
        marketPrice: '₹5,200-6,000/quintal',
        reasons: ['High oil content', 'Good for sandy soil', 'Summer crop', 'Export potential']
      },
      {
        cropId: 'sugarcane',
        name: 'Sugarcane / गन्ना',
        confidence: 0.87,
        sowingWindow: 'February - April',
        expectedYield: '800-1200 quintals/hectare',
        waterRequirement: 'High (1500-2500mm)',
        fertilizers: ['NPK 12:32:16', 'Urea', 'Potash', 'Micronutrients'],
        pesticides: ['Chlorpyrifos', 'Imidacloprid', 'Carbofuran'],
        marketPrice: '₹280-350/quintal',
        reasons: ['Long duration crop', 'High biomass', 'Sugar industry demand', 'Multiple harvests']
      },
      {
        cropId: 'tomato',
        name: 'Hybrid Tomato / संकर टमाटर',
        confidence: 0.80,
        sowingWindow: 'February - March',
        expectedYield: '400-600 quintals/hectare',
        waterRequirement: 'Medium (400-600mm)',
        fertilizers: ['NPK 19:19:19', 'Calcium', 'Magnesium'],
        pesticides: ['Imidacloprid', 'Mancozeb', 'Carbendazim'],
        marketPrice: '₹1,000-3,000/quintal',
        reasons: ['High value vegetable', 'Year-round demand', 'Processing industry', 'Quick returns']
      },
      {
        cropId: 'onion',
        name: 'Onion / प्याज',
        confidence: 0.78,
        sowingWindow: 'November - January',
        expectedYield: '250-400 quintals/hectare',
        waterRequirement: 'Medium (350-550mm)',
        fertilizers: ['NPK 10:26:26', 'Sulphur', 'Potash'],
        pesticides: ['Mancozeb', 'Copper Oxychloride', 'Carbendazim'],
        marketPrice: '₹1,500-4,000/quintal',
        reasons: ['Essential vegetable', 'Good storage life', 'Export potential', 'High market demand']
      },
      {
        cropId: 'potato',
        name: 'Potato / आलू',
        confidence: 0.83,
        sowingWindow: 'October - December',
        expectedYield: '200-350 quintals/hectare',
        waterRequirement: 'Medium (400-600mm)',
        fertilizers: ['NPK 12:32:16', 'Potash', 'Phosphorus'],
        pesticides: ['Imidacloprid', 'Mancozeb', 'Metalaxyl'],
        marketPrice: '₹800-2,000/quintal',
        reasons: ['Staple food crop', 'Processing industry', 'Good storage', 'Multiple varieties']
      }
    ]
    setAllCrops(comprehensiveCrops)
    setFilteredCrops(comprehensiveCrops)
  }, [])

  // Search functionality
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredCrops(allCrops)
      return
    }

    const filtered = allCrops.filter(crop => 
      crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.cropId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.fertilizers.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      crop.pesticides.some(p => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
      crop.reasons.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    setFilteredCrops(filtered)
  }, [searchQuery, allCrops])

  // Crop images that change every 8 seconds
  const cropImages = [
    "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=400&h=200&fit=crop"
  ]

  // Weather images that change every 8 seconds
  const weatherImages = [
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1419833479618-c595710e6020?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=200&fit=crop"
  ]

  useEffect(() => {
    const cropInterval = setInterval(() => {
      setCurrentCropImage((prev) => (prev + 1) % cropImages.length)
    }, 8000)
    
    const weatherInterval = setInterval(() => {
      setCurrentWeatherImage((prev) => (prev + 1) % weatherImages.length)
    }, 8000)
    
    return () => {
      clearInterval(cropInterval)
      clearInterval(weatherInterval)
    }
  }, [])

  const startVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.lang = 'hi-IN'
      recognition.continuous = false
      recognition.interimResults = false
      
      recognition.onstart = () => {
        setIsListening(true)
      }
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setPreviousCrops(transcript)
        setIsListening(false)
      }
      
      recognition.onerror = () => {
        setIsListening(false)
      }
      
      recognition.onend = () => {
        setIsListening(false)
      }
      
      recognition.start()
    }
  }

  const soilTypes = [
    { value: 'clay', label: 'Clay Soil / चिकनी मिट्टी', description: 'Heavy, water-retaining soil, ideal for rice' },
    { value: 'loam', label: 'Loam Soil / दोमट मिट्टी', description: 'Balanced, fertile soil, best for most crops' },
    { value: 'sandy', label: 'Sandy Soil / बलुई मिट्टी', description: 'Light, well-draining soil, good for groundnut' },
    { value: 'silt', label: 'Silt Soil / गाद मिट्टी', description: 'Fine particles, good fertility, suitable for vegetables' },
    { value: 'black', label: 'Black Soil / काली मिट्टी', description: 'Cotton-growing regions, high water retention' },
    { value: 'red', label: 'Red Soil / लाल मिट्टी', description: 'Iron-rich, well-drained, good for millets' },
    { value: 'alluvial', label: 'Alluvial Soil / जलोढ़ मिट्टी', description: 'River deposited, very fertile, ideal for wheat & rice' },
    { value: 'laterite', label: 'Laterite Soil / लैटेराइट मिट्टी', description: 'Iron & aluminum rich, good for cashew & coconut' },
    { value: 'desert', label: 'Desert Soil / मरुस्थलीय मिट्टी', description: 'Arid soil, suitable for drought-resistant crops' },
    { value: 'mountain', label: 'Mountain Soil / पर्वतीय मिट्टी', description: 'High altitude soil, good for tea & coffee' },
    { value: 'saline', label: 'Saline Soil / लवणीय मिट्टी', description: 'Salt-affected soil, needs special treatment' },
    { value: 'peaty', label: 'Peaty Soil / दलदली मिट्टी', description: 'Organic-rich, acidic soil, good for certain crops' }
  ]

  const getCurrentMonth = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ]
    return months[new Date().getMonth()]
  }

  const getCropRecommendations = async () => {
    setIsLoading(true)
    
    // Enhanced comprehensive crop recommendation system
    setTimeout(() => {
      const mockRecommendations: CropRecommendation[] = []
      
      // Rule-based logic for crop recommendations with comprehensive soil type support
      const currentMonth = getCurrentMonth()
      const isWinterSeason = ['October', 'November', 'December', 'January', 'February'].includes(currentMonth)
      const isSummerSeason = ['March', 'April', 'May', 'June'].includes(currentMonth)
      const isKharifSeason = ['June', 'July', 'August', 'September'].includes(currentMonth)

      // Enhanced recommendations based on soil type
      switch (soilType) {
        case 'alluvial':
          if (isWinterSeason) {
            mockRecommendations.push({
              cropId: 'wheat',
              name: 'Wheat / गेहूं',
              confidence: 0.95,
              sowingWindow: 'October - December',
              expectedYield: '35-45 quintals/hectare',
              waterRequirement: 'Medium (450-650mm)',
              fertilizers: ['NPK 12:32:16', 'Urea', 'DAP', 'Zinc Sulphate'],
              pesticides: ['Chlorpyrifos', 'Imidacloprid', 'Propiconazole'],
              marketPrice: '₹2,100-2,400/quintal',
              reasons: [
                'Alluvial soil is most fertile for wheat',
                'Excellent water retention and drainage balance',
                'High organic matter content boosts yield',
                'Perfect nutrient availability for grain development'
              ]
            })
          }
          if (isKharifSeason) {
            mockRecommendations.push({
              cropId: 'rice',
              name: 'Basmati Rice / बासमती चावल',
              confidence: 0.93,
              sowingWindow: 'June - July',
              expectedYield: '45-60 quintals/hectare',
              waterRequirement: 'High (1200-1500mm)',
              fertilizers: ['NPK 10:26:26', 'Urea', 'Potash', 'Organic Compost'],
              pesticides: ['Carbofuran', 'Tricyclazole', 'Isoprothiolane'],
              marketPrice: '₹3,500-4,200/quintal',
              reasons: [
                'Premium quality rice in alluvial soil',
                'Excellent grain quality and aroma',
                'High export potential and market value',
                'Ideal soil fertility for basmati cultivation'
              ]
            })
          }
          break

        case 'black':
          mockRecommendations.push({
            cropId: 'cotton',
            name: 'Bt Cotton / बीटी कपास',
            confidence: 0.90,
            sowingWindow: 'April - June',
            expectedYield: '18-25 quintals/hectare',
            waterRequirement: 'Medium (500-800mm)',
            fertilizers: ['NPK 17:17:17', 'Urea', 'SSP', 'Boron'],
            pesticides: ['Emamectin Benzoate', 'Spinosad', 'Imidacloprid'],
            marketPrice: '₹5,800-6,500/quintal',
            reasons: [
              'Black soil has perfect water retention for cotton',
              'High clay content provides excellent nutrient holding',
              'Traditional cotton belt with proven success',
              'Premium fiber quality in black soil'
            ]
          })
          if (isWinterSeason) {
            mockRecommendations.push({
              cropId: 'sorghum',
              name: 'Sorghum / ज्वार',
              confidence: 0.82,
              sowingWindow: 'October - November',
              expectedYield: '25-35 quintals/hectare',
              waterRequirement: 'Low-Medium (400-600mm)',
              fertilizers: ['NPK 10:26:26', 'Urea', 'Phosphorus'],
              pesticides: ['Atrazine', 'Chlorpyrifos'],
              marketPrice: '₹2,200-2,800/quintal',
              reasons: [
                'Drought-resistant crop perfect for black soil',
                'Good fodder value for livestock',
                'Suitable for semi-arid regions',
                'Multiple harvests possible'
              ]
            })
          }
          break

        case 'red':
          mockRecommendations.push({
            cropId: 'millets',
            name: 'Finger Millet / रागी',
            confidence: 0.88,
            sowingWindow: 'June - August',
            expectedYield: '15-25 quintals/hectare',
            waterRequirement: 'Low (300-500mm)',
            fertilizers: ['NPK 10:26:26', 'Organic Manure', 'Phosphorus'],
            pesticides: ['Organic Neem Oil', 'Triazophos'],
            marketPrice: '₹3,200-4,000/quintal',
            reasons: [
              'Red soil ideal for millet cultivation',
              'High nutritional value crop',
              'Drought-resistant and climate-resilient',
              'Growing market demand for healthy grains'
            ]
          })
          if (isSummerSeason) {
            mockRecommendations.push({
              cropId: 'groundnut',
              name: 'Groundnut / मूंगफली',
              confidence: 0.85,
              sowingWindow: 'April - June',
              expectedYield: '22-30 quintals/hectare',
              waterRequirement: 'Medium (500-700mm)',
              fertilizers: ['NPK 20:20:0', 'Gypsum', 'Calcium', 'Sulphur'],
              pesticides: ['Chlorpyrifos', 'Triazophos', 'Carbendazim'],
              marketPrice: '₹5,200-6,000/quintal',
              reasons: [
                'Red soil provides excellent drainage for pods',
                'Good calcium content enhances oil quality',
                'Summer crop with high market value',
                'Nitrogen fixation improves soil fertility'
              ]
            })
          }
          break

        case 'laterite':
          mockRecommendations.push({
            cropId: 'cashew',
            name: 'Cashew / काजू',
            confidence: 0.87,
            sowingWindow: 'May - June',
            expectedYield: '8-12 quintals/hectare',
            waterRequirement: 'Medium (600-1000mm)',
            fertilizers: ['NPK 10:10:20', 'Organic Compost', 'Micronutrients'],
            pesticides: ['Copper Oxychloride', 'Mancozeb'],
            marketPrice: '₹120-150/kg',
            reasons: [
              'Laterite soil perfect for cashew plantation',
              'High-value crop with excellent returns',
              'Suitable for coastal and hilly regions',
              'Long-term investment with steady income'
            ]
          })
          mockRecommendations.push({
            cropId: 'coconut',
            name: 'Coconut / नारियल',
            confidence: 0.84,
            sowingWindow: 'May - September',
            expectedYield: '80-120 nuts/palm/year',
            waterRequirement: 'High (1000-1500mm)',
            fertilizers: ['NPK 16:16:16', 'Organic Manure', 'Magnesium'],
            pesticides: ['Copper Sulphate', 'Bordeaux Mixture'],
            marketPrice: '₹15-25/nut',
            reasons: [
              'Laterite soil with good drainage suits coconut',
              'Perennial crop with multiple products',
              'High market demand for coconut products',
              'Suitable for tropical coastal regions'
            ]
          })
          break

        case 'sandy':
          mockRecommendations.push({
            cropId: 'watermelon',
            name: 'Watermelon / तरबूज',
            confidence: 0.86,
            sowingWindow: 'February - April',
            expectedYield: '200-300 quintals/hectare',
            waterRequirement: 'Medium (400-600mm)',
            fertilizers: ['NPK 19:19:19', 'Potash', 'Calcium'],
            pesticides: ['Imidacloprid', 'Carbendazim', 'Mancozeb'],
            marketPrice: '₹800-1,500/quintal',
            reasons: [
              'Sandy soil provides excellent drainage for melons',
              'Quick-growing summer crop',
              'High market demand in summer',
              'Good profit margins with proper management'
            ]
          })
          if (isKharifSeason) {
            mockRecommendations.push({
              cropId: 'pearl_millet',
              name: 'Pearl Millet / बाजरा',
              confidence: 0.83,
              sowingWindow: 'June - July',
              expectedYield: '20-30 quintals/hectare',
              waterRequirement: 'Low (250-400mm)',
              fertilizers: ['NPK 10:26:26', 'Urea', 'Zinc'],
              pesticides: ['Atrazine', 'Chlorpyrifos'],
              marketPrice: '₹2,000-2,500/quintal',
              reasons: [
                'Extremely drought-tolerant for sandy soil',
                'Nutritious grain with growing health awareness',
                'Suitable for arid and semi-arid regions',
                'Climate-resilient crop'
              ]
            })
          }
          break

        case 'mountain':
          mockRecommendations.push({
            cropId: 'tea',
            name: 'Tea / चाय',
            confidence: 0.91,
            sowingWindow: 'March - May',
            expectedYield: '1500-2500 kg/hectare',
            waterRequirement: 'High (1200-2000mm)',
            fertilizers: ['NPK 15:15:15', 'Organic Compost', 'Sulphur'],
            pesticides: ['Copper Oxychloride', 'Imidacloprid'],
            marketPrice: '₹200-500/kg',
            reasons: [
              'High altitude and cool climate perfect for tea',
              'Premium quality tea in mountain soil',
              'High-value crop with export potential',
              'Suitable for slopes and terraced cultivation'
            ]
          })
          mockRecommendations.push({
            cropId: 'apple',
            name: 'Apple / सेब',
            confidence: 0.89,
            sowingWindow: 'November - February',
            expectedYield: '150-250 quintals/hectare',
            waterRequirement: 'Medium (700-1000mm)',
            fertilizers: ['NPK 10:10:10', 'Organic Manure', 'Calcium'],
            pesticides: ['Mancozeb', 'Imidacloprid', 'Carbendazim'],
            marketPrice: '₹3,000-8,000/quintal',
            reasons: [
              'Cool climate essential for apple cultivation',
              'High-value fruit with premium market',
              'Suitable for hilly terrain',
              'Long-term orchard investment'
            ]
          })
          break

        case 'saline':
          mockRecommendations.push({
            cropId: 'barley',
            name: 'Barley / जौ',
            confidence: 0.78,
            sowingWindow: 'October - December',
            expectedYield: '20-30 quintals/hectare',
            waterRequirement: 'Low-Medium (300-500mm)',
            fertilizers: ['NPK 12:32:16', 'Gypsum', 'Organic Matter'],
            pesticides: ['Propiconazole', 'Chlorpyrifos'],
            marketPrice: '₹1,800-2,200/quintal',
            reasons: [
              'Salt-tolerant crop suitable for saline soil',
              'Good fodder and grain value',
              'Helps in soil reclamation',
              'Suitable for marginal lands'
            ]
          })
          break

        default:
          // Enhanced general recommendations
          mockRecommendations.push({
            cropId: 'maize',
            name: 'Hybrid Maize / संकर मक्का',
            confidence: 0.75,
            sowingWindow: 'June - July',
            expectedYield: '35-50 quintals/hectare',
            waterRequirement: 'Medium (500-750mm)',
            fertilizers: ['NPK 12:32:16', 'Urea', 'Zinc Sulphate', 'Boron'],
            pesticides: ['Atrazine', 'Chlorpyrifos', 'Carbendazim'],
            marketPrice: '₹1,900-2,200/quintal',
            reasons: [
              'Highly adaptable to various soil types',
              'Good market demand for food and feed',
              'Suitable for mechanized farming',
              'Multiple uses in food processing industry'
            ]
          })
      }

      // Add seasonal vegetables as secondary recommendations
      if (isSummerSeason) {
        mockRecommendations.push({
          cropId: 'tomato',
          name: 'Hybrid Tomato / संकर टमाटर',
          confidence: 0.80,
          sowingWindow: 'February - March',
          expectedYield: '400-600 quintals/hectare',
          waterRequirement: 'Medium (400-600mm)',
          fertilizers: ['NPK 19:19:19', 'Calcium', 'Magnesium'],
          pesticides: ['Imidacloprid', 'Mancozeb', 'Carbendazim'],
          marketPrice: '₹1,000-3,000/quintal',
          reasons: [
            'High-value vegetable crop',
            'Good market demand year-round',
            'Suitable for protected cultivation',
            'Multiple harvests increase profitability'
          ]
        })
      }

      setRecommendations(mockRecommendations.sort((a, b) => b.confidence - a.confidence))
      setIsLoading(false)
    }, 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!soilType) {
      alert('Please select soil type')
      return
    }
    getCropRecommendations()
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

  const startVoiceInputForFarmSize = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US'
      recognition.continuous = false
      recognition.interimResults = false
      
      recognition.onstart = () => {
        setIsListening(true)
      }
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setFarmSize(transcript)
        setIsListening(false)
      }
      
      recognition.onerror = () => {
        setIsListening(false)
      }
      
      recognition.onend = () => {
        setIsListening(false)
      }
      
      recognition.start()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 shadow-xl border-b-4 border-green-300">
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
                <div className="p-2 bg-white/20 rounded-lg">
                  <Sprout className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-white">Crop Advisory</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="flex items-center space-x-2 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
              >
                <Search className="h-4 w-4" />
                <span className="text-sm">Search Crops</span>
              </button>
              <button
                onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'hi' : 'en')}
                className="flex items-center space-x-2 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
              >
                <Languages className="h-4 w-4" />
                <span className="text-sm">{currentLanguage === 'en' ? 'हिंदी' : 'English'}</span>
              </button>
              <div className="flex items-center space-x-2 text-sm text-white">
                <MapPin className="h-4 w-4" />
                <span>{userLocation}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        {showSearch && (
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-2xl border-4 border-blue-200 p-6">
              <div className="flex items-center space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search crops by name, fertilizer, pesticide, or benefits..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-blue-200 focus:border-blue-500 rounded-xl text-lg"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
                <button
                  onClick={() => setShowSearch(false)}
                  className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
              {searchQuery && (
                <div className="mt-4 text-sm text-gray-600">
                  Found {filteredCrops.length} crop(s) matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        )}

        {/* Search Results */}
        {showSearch && searchQuery && (
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-2xl border-4 border-green-200 p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Search Results</h3>
              {filteredCrops.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-500 text-lg">No crops found matching your search.</div>
                  <div className="text-gray-400 text-sm mt-2">Try searching for wheat, rice, cotton, tomato, etc.</div>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredCrops.map((crop, index) => (
                    <div key={crop.cropId} className="border-2 border-gray-200 rounded-xl p-4 hover:border-green-400 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">{crop.name}</h4>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">Confidence:</span>
                              <div className="flex items-center space-x-1">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-green-500 h-2 rounded-full" 
                                    style={{ width: `${crop.confidence * 100}%` }}
                                  />
                                </div>
                                <span className="text-sm font-medium text-green-600">
                                  {Math.round(crop.confidence * 100)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Market Price</div>
                          <div className="text-lg font-bold text-green-600">{crop.marketPrice}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Calendar className="h-4 w-4 text-gray-600" />
                            <span className="text-sm font-medium text-gray-700">Sowing</span>
                          </div>
                          <p className="text-sm text-gray-900">{crop.sowingWindow}</p>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Sprout className="h-4 w-4 text-gray-600" />
                            <span className="text-sm font-medium text-gray-700">Yield</span>
                          </div>
                          <p className="text-sm text-gray-900">{crop.expectedYield}</p>
                        </div>

                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Droplets className="h-4 w-4 text-gray-600" />
                            <span className="text-sm font-medium text-gray-700">Water</span>
                          </div>
                          <p className="text-sm text-gray-900">{crop.waterRequirement}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Fertilizers</h5>
                          <div className="flex flex-wrap gap-1">
                            {crop.fertilizers.slice(0, 3).map((fertilizer, idx) => (
                              <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                {fertilizer}
                              </span>
                            ))}
                            {crop.fertilizers.length > 3 && (
                              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                +{crop.fertilizers.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Key Benefits</h5>
                          <ul className="space-y-1">
                            {crop.reasons.slice(0, 2).map((reason, idx) => (
                              <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Crop Images Box */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 rounded-2xl p-6 shadow-2xl border-4 border-orange-300">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Featured Crops</h3>
                <p className="text-orange-100">Discover the best crops for your region</p>
              </div>
              <div className="relative">
                <img 
                  src={cropImages[currentCropImage]} 
                  alt="Featured Crop" 
                  className="w-32 h-20 rounded-xl object-cover border-4 border-white/30 transition-opacity duration-1000 shadow-lg"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse border-2 border-white"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Weather Box */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 rounded-2xl p-6 shadow-2xl border-4 border-cyan-300">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Weather Conditions</h3>
                <p className="text-cyan-100 mb-4">Perfect conditions for farming today</p>
                <div className="relative mx-auto">
                  <img 
                    src={weatherImages[currentWeatherImage]} 
                    alt="Weather" 
                    className="w-48 h-32 rounded-xl object-cover border-4 border-white/30 transition-opacity duration-1000 shadow-lg mx-auto"
                  />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-bounce border-2 border-white"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!recommendations.length ? (
          /* Input Form */
          <div className="bg-white rounded-2xl shadow-2xl border-4 border-green-200 p-8">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-3">Get Personalized Crop Recommendations</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Tell us about your farm and we'll recommend the best crops for your soil and season using AI-powered analysis.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-lg font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
                  Soil Type / मिट्टी का प्रकार *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {soilTypes.map((soil) => (
                    <div
                      key={soil.value}
                      className={`p-4 border-3 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                        soilType === soil.value
                          ? 'border-green-500 bg-gradient-to-r from-green-50 to-blue-50 shadow-lg'
                          : 'border-gray-300 hover:border-green-400 hover:shadow-md bg-white'
                      }`}
                      onClick={() => setSoilType(soil.value)}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="soilType"
                          value={soil.value}
                          checked={soilType === soil.value}
                          onChange={() => setSoilType(soil.value)}
                          className="text-primary-500 focus:ring-primary-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{soil.label}</p>
                          <p className="text-sm text-gray-600">{soil.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="soilPH" className="block text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                    Soil pH Level / मिट्टी का pH (Optional)
                  </label>
                  <select
                    id="soilPH"
                    value={soilPH}
                    onChange={(e) => setSoilPH(e.target.value)}
                    className="input-field border-2 border-blue-200 focus:border-blue-500 rounded-xl"
                  >
                    <option value="">Select pH range</option>
                    <option value="acidic">Acidic (&lt; 6.0)</option>
                    <option value="neutral">Neutral (6.0 - 7.0)</option>
                    <option value="alkaline">Alkaline (&gt; 7.0)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="farmSize" className="block text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    Farm Size / खेत का आकार (Optional)
                  </label>
                  <div className="flex space-x-2">
                    <select
                      id="farmSize"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                      className="input-field flex-1 border-2 border-purple-200 focus:border-purple-500 rounded-xl"
                    >
                      <option value="">Select farm size</option>
                      <option value="small">Small (&lt; 2 acres)</option>
                      <option value="medium">Medium (2-10 acres)</option>
                      <option value="large">Large (&gt; 10 acres)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="previousCrops" className="block text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                  Previous Crops / पिछली फसलें (Optional)
                </label>
                <div className="flex space-x-2">
                  <input
                    id="previousCrops"
                    type="text"
                    value={previousCrops}
                    onChange={(e) => setPreviousCrops(e.target.value)}
                    className="input-field flex-1 border-2 border-orange-200 focus:border-orange-500 rounded-xl"
                    placeholder="e.g., Rice, Wheat, Cotton"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="currentMonth" className="block text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Current Month / वर्तमान महीना
                </label>
                <select
                  id="currentMonth"
                  value={currentMonth}
                  onChange={(e) => setCurrentMonth(e.target.value)}
                  className="input-field border-2 border-indigo-200 focus:border-indigo-500 rounded-xl w-full"
                  required
                >
                  <option value="">Select current month</option>
                  <option value="january">January / जनवरी</option>
                  <option value="february">February / फरवरी</option>
                  <option value="march">March / मार्च</option>
                  <option value="april">April / अप्रैल</option>
                  <option value="may">May / मई</option>
                  <option value="june">June / जून</option>
                  <option value="july">July / जुलाई</option>
                  <option value="august">August / अगस्त</option>
                  <option value="september">September / सितंबर</option>
                  <option value="october">October / अक्टूबर</option>
                  <option value="november">November / नवंबर</option>
                  <option value="december">December / दिसंबर</option>
                </select>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border-2 border-emerald-200">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Current Season: {getCurrentMonth()}</p>
                    <p className="text-emerald-700 font-medium">Recommendations will be based on current month and optimal growing conditions</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !soilType || !currentMonth}
                className="w-full py-4 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 hover:from-green-600 hover:via-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Analyzing Your Farm with AI...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <Sprout className="h-6 w-6" />
                    <span>Get AI-Powered Crop Recommendations</span>
                  </div>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Recommendations Results */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Recommended Crops for Your Farm</h2>
              <button
                onClick={() => {
                  setRecommendations([])
                  setSoilType('')
                  setSoilPH('')
                  setPreviousCrops('')
                  setFarmSize('')
                  setCurrentMonth('')
                }}
                className="btn-secondary"
              >
                New Analysis
              </button>
            </div>

            <div className="grid gap-6">
              {recommendations.map((crop, index) => (
                <div key={crop.cropId} className="card">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        index === 0 ? 'bg-primary-500' : index === 1 ? 'bg-accent-500' : 'bg-secondary-500'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{crop.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">Confidence:</span>
                          <div className="flex items-center space-x-1">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-primary-500 h-2 rounded-full" 
                                style={{ width: `${crop.confidence * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-primary-600">
                              {Math.round(crop.confidence * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <Calendar className="h-4 w-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">Sowing Window</span>
                      </div>
                      <p className="text-sm text-gray-900">{crop.sowingWindow}</p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <Sprout className="h-4 w-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">Expected Yield</span>
                      </div>
                      <p className="text-sm text-gray-900">{crop.expectedYield}</p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <Droplets className="h-4 w-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">Water Need</span>
                      </div>
                      <p className="text-sm text-gray-900">{crop.waterRequirement}</p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <ThermometerSun className="h-4 w-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">Market Price</span>
                      </div>
                      <p className="text-sm font-medium text-green-600">{crop.marketPrice}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Recommended Fertilizers</h4>
                      <div className="flex flex-wrap gap-2">
                        {crop.fertilizers.map((fertilizer, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
                            {fertilizer}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Pest Control</h4>
                      <div className="flex flex-wrap gap-2">
                        {crop.pesticides.map((pesticide, idx) => (
                          <span key={idx} className="px-2 py-1 bg-accent-100 text-accent-800 text-xs rounded-full">
                            {pesticide}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Why This Crop?</h4>
                    <ul className="space-y-1">
                      {crop.reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


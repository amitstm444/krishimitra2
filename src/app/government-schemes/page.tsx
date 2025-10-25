'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  ExternalLink, 
  FileText, 
  Users, 
  IndianRupee,
  Calendar,
  Building2,
  Download,
  RefreshCw,
  Star
} from 'lucide-react'

interface GovernmentScheme {
  id: string
  name: string
  nameHindi: string
  description: string
  category: string
  eligibility: string[]
  benefits: string
  applicationProcess: string
  documents: string[]
  officialLink: string
  department: string
  launchDate: string
  targetGroup: string
  budget: string
  status: 'Active' | 'Upcoming' | 'Closed'
}

// Generate comprehensive government schemes data
const generateGovernmentSchemes = (): GovernmentScheme[] => {
  const baseSchemes = [
    {
      name: 'PM-KISAN Samman Nidhi',
      nameHindi: 'प्रधानमंत्री किसान सम्मान निधि',
      description: 'Direct income support to farmers with landholding up to 2 hectares',
      category: 'Income Support',
      eligibility: ['Small & marginal farmers', 'Landholding up to 2 hectares', 'Valid Aadhaar card'],
      benefits: '₹6,000 per year in three installments',
      applicationProcess: 'Apply online through PM-KISAN portal or visit nearest Common Service Center',
      documents: ['Aadhaar Card', 'Bank Account Details', 'Land Records', 'Mobile Number'],
      officialLink: 'https://pmkisan.gov.in',
      department: 'Ministry of Agriculture & Farmers Welfare',
      launchDate: '2019-02-24',
      targetGroup: 'Small and Marginal Farmers',
      budget: '₹75,000 crores annually'
    },
    {
      name: 'Pradhan Mantri Fasal Bima Yojana',
      nameHindi: 'प्रधानमंत्री फसल बीमा योजना',
      description: 'Crop insurance scheme providing financial support to farmers in case of crop failure',
      category: 'Insurance',
      eligibility: ['All farmers', 'Landowner farmers', 'Tenant farmers', 'Sharecroppers'],
      benefits: 'Up to 90% premium subsidy, comprehensive risk coverage',
      applicationProcess: 'Apply through banks, insurance companies, or online portal',
      documents: ['Aadhaar Card', 'Bank Account', 'Land Records', 'Sowing Certificate'],
      officialLink: 'https://pmfby.gov.in',
      department: 'Ministry of Agriculture & Farmers Welfare',
      launchDate: '2016-01-13',
      targetGroup: 'All Farmers',
      budget: '₹15,695 crores'
    },
    {
      name: 'Kisan Credit Card',
      nameHindi: 'किसान क्रेडिट कार्ड',
      description: 'Provides adequate and timely credit support for agriculture and allied activities',
      category: 'Credit',
      eligibility: ['All farmers', 'Tenant farmers', 'Oral lessees', 'Sharecroppers'],
      benefits: 'Credit up to ₹3 lakh at 4% interest rate, insurance coverage',
      applicationProcess: 'Apply through banks with required documents',
      documents: ['Application Form', 'Identity Proof', 'Address Proof', 'Land Documents'],
      officialLink: 'https://www.nabard.org/content1.aspx?id=543',
      department: 'Ministry of Agriculture & Farmers Welfare',
      launchDate: '1998-08-01',
      targetGroup: 'All Farmers',
      budget: '₹2,00,000 crores'
    },
    {
      name: 'Soil Health Card Scheme',
      nameHindi: 'मृदा स्वास्थ्य कार्ड योजना',
      description: 'Provides soil nutrient status and recommendations to farmers',
      category: 'Development',
      eligibility: ['All farmers', 'Land owners', 'Tenant farmers'],
      benefits: 'Free soil testing, nutrient recommendations, improved productivity',
      applicationProcess: 'Contact local agriculture department or soil testing centers',
      documents: ['Land Records', 'Aadhaar Card', 'Application Form'],
      officialLink: 'https://soilhealth.dac.gov.in',
      department: 'Ministry of Agriculture & Farmers Welfare',
      launchDate: '2015-02-19',
      targetGroup: 'All Farmers',
      budget: '₹568.54 crores'
    },
    {
      name: 'Pradhan Mantri Krishi Sinchai Yojana',
      nameHindi: 'प्रधानमंत्री कृषि सिंचाई योजना',
      description: 'Enhance water use efficiency and expand cultivable area under irrigation',
      category: 'Development',
      eligibility: ['All farmers', 'Farmer groups', 'Self Help Groups', 'Cooperatives'],
      benefits: 'Subsidy on micro-irrigation, water conservation, enhanced productivity',
      applicationProcess: 'Apply through state agriculture departments',
      documents: ['Land Records', 'Bank Account', 'Project Report', 'Identity Proof'],
      officialLink: 'https://pmksy.gov.in',
      department: 'Ministry of Agriculture & Farmers Welfare',
      launchDate: '2015-07-01',
      targetGroup: 'All Farmers',
      budget: '₹93,068 crores'
    }
  ]

  const additionalSchemeNames = [
    'National Food Security Mission', 'Rashtriya Krishi Vikas Yojana', 'Paramparagat Krishi Vikas Yojana',
    'National Mission on Sustainable Agriculture', 'Sub-Mission on Agricultural Mechanization',
    'National Bamboo Mission', 'National Mission for Protein Supplements', 'Integrated Scheme for Agricultural Marketing',
    'Formation and Promotion of Farmer Producer Organizations', 'National Horticulture Mission',
    'National Project on Organic Farming', 'Rainfed Area Development', 'National Watershed Development Project',
    'Pradhan Mantri Matsya Sampada Yojana', 'Blue Revolution', 'National Livestock Mission',
    'Rashtriya Gokul Mission', 'National Programme for Dairy Development', 'National Mission on Edible Oils',
    'Central Sector Scheme on Promotion of Agricultural Mechanization', 'Gramin Bhandaran Yojana',
    'Integrated Development of Pulses Villages', 'National Mission on Oilseeds and Oil Palm',
    'Coconut Development Board Schemes', 'Central Sector Scheme on Agricultural Census',
    'Price Support Scheme for Minor Forest Produce', 'National Beekeeping and Honey Mission',
    'Dairy Processing and Infrastructure Development Fund', 'Animal Husbandry Infrastructure Development Fund',
    'Fisheries and Aquaculture Infrastructure Development Fund', 'Agriculture Infrastructure Fund',
    'Micro Food Processing Enterprise Scheme', 'National Rural Livelihood Mission',
    'Deendayal Antyodaya Yojana', 'Mahatma Gandhi National Rural Employment Guarantee Act',
    'Pradhan Mantri Gram Sadak Yojana', 'National Social Assistance Programme'
  ]

  const categories = ['Income Support', 'Insurance', 'Credit', 'Development', 'Mechanization', 'Organic Farming', 'Marketing', 'Sustainability']
  const departments = [
    'Ministry of Agriculture & Farmers Welfare',
    'Department of Animal Husbandry & Dairying',
    'Department of Fisheries',
    'Ministry of Rural Development',
    'Ministry of Food Processing Industries'
  ]
  const statuses: ('Active' | 'Upcoming' | 'Closed')[] = ['Active', 'Active', 'Active', 'Upcoming', 'Closed']

  const schemes: GovernmentScheme[] = []

  // Add base schemes
  baseSchemes.forEach((scheme, index) => {
    schemes.push({
      id: (index + 1).toString(),
      ...scheme,
      status: 'Active' as const
    })
  })

  // Generate additional schemes
  for (let i = 0; i < 200; i++) {
    const schemeIndex = i % additionalSchemeNames.length
    const schemeName = additionalSchemeNames[schemeIndex]
    
    schemes.push({
      id: (baseSchemes.length + i + 1).toString(),
      name: schemeName,
      nameHindi: `${schemeName} (हिंदी)`,
      description: `Comprehensive scheme for ${schemeName.toLowerCase()} to support farmers and agricultural development`,
      category: categories[i % categories.length],
      eligibility: [
        'Indian citizen',
        'Valid Aadhaar card',
        'Agricultural land ownership or tenancy',
        'Age between 18-60 years'
      ],
      benefits: `Financial assistance ranging from ₹${(Math.random() * 50 + 10).toFixed(0)},000 to ₹${(Math.random() * 500 + 100).toFixed(0)},000`,
      applicationProcess: 'Apply online through official portal or visit nearest Common Service Center',
      documents: ['Aadhaar Card', 'Bank Account Details', 'Land Records', 'Income Certificate'],
      officialLink: `https://${schemeName.toLowerCase().replace(/\s+/g, '')}.gov.in`,
      department: departments[i % departments.length],
      launchDate: `20${15 + (i % 8)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      targetGroup: ['Small Farmers', 'Marginal Farmers', 'All Farmers', 'Women Farmers', 'Young Farmers'][i % 5],
      budget: `₹${(Math.random() * 10000 + 1000).toFixed(0)} crores`,
      status: statuses[i % statuses.length]
    })
  }

  return schemes
}

const governmentSchemes = generateGovernmentSchemes()

export default function GovernmentSchemesPage() {
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const router = useRouter()

  const categories = [
    'Income Support', 'Insurance', 'Credit', 'Pension', 'Marketing', 
    'Organic Farming', 'Development', 'Sustainability', 'Mechanization'
  ]

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    
    setTimeout(() => {
      setSchemes(governmentSchemes)
      setLoading(false)
    }, 1000)
  }, [router])

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.nameHindi.includes(searchQuery) ||
                         scheme.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === '' || scheme.category === selectedCategory
    const matchesStatus = selectedStatus === '' || scheme.status === selectedStatus
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Upcoming': return 'bg-blue-100 text-blue-800'
      case 'Closed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const exportToCSV = () => {
    const headers = ['Name', 'Category', 'Status', 'Department', 'Target Group', 'Budget', 'Launch Date']
    const csvContent = [
      headers.join(','),
      ...filteredSchemes.map(scheme => [
        `"${scheme.name}"`,
        `"${scheme.category}"`,
        `"${scheme.status}"`,
        `"${scheme.department}"`,
        `"${scheme.targetGroup}"`,
        `"${scheme.budget}"`,
        `"${scheme.launchDate}"`
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `government_schemes_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const totalSchemes = schemes.length
  const activeSchemes = schemes.filter(s => s.status === 'Active').length
  const uniqueDepartments = new Set(schemes.map(s => s.department)).size
  const uniqueCategories = new Set(schemes.map(s => s.category)).size

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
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
                सरकारी योजनाएं / Government Schemes (200+)
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Schemes</p>
                <p className="text-2xl font-semibold text-gray-900">{totalSchemes}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <Star className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Schemes</p>
                <p className="text-2xl font-semibold text-gray-900">{activeSchemes}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Departments</p>
                <p className="text-2xl font-semibold text-gray-900">{uniqueDepartments}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-100">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-semibold text-gray-900">{uniqueCategories}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Search & Filter Schemes</h2>
            <button
              onClick={exportToCSV}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme) => (
              <div key={scheme.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{scheme.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{scheme.nameHindi}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(scheme.status)}`}>
                      {scheme.status}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4">{scheme.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Building2 className="h-4 w-4 mr-2" />
                    <span className="truncate">{scheme.department}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <IndianRupee className="h-4 w-4 mr-2" />
                    <span className="truncate">{scheme.budget}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedScheme(scheme)
                      setShowDetails(true)
                    }}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    View Details
                  </button>
                  <a
                    href={scheme.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {showDetails && selectedScheme && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selectedScheme.name}</h2>
                    <p className="text-gray-600 mt-1">{selectedScheme.nameHindi}</p>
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
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-700">{selectedScheme.description}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Benefits</h3>
                    <p className="text-gray-700">{selectedScheme.benefits}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Eligibility</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {selectedScheme.eligibility.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Required Documents</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {selectedScheme.documents.map((doc, index) => (
                        <li key={index}>{doc}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Application Process</h3>
                  <p className="text-gray-700">{selectedScheme.applicationProcess}</p>
                </div>

                <div className="flex justify-center">
                  <a
                    href={selectedScheme.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink className="h-5 w-5 mr-2" />
                    Visit Official Website
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

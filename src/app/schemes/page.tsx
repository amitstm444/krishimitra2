'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  FileText, 
  ExternalLink, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  IndianRupee,
  Users,
  Sprout,
  Tractor,
  Droplets,
  Zap,
  Home,
  GraduationCap,
  Heart
} from 'lucide-react'

interface Scheme {
  id: string
  name: string
  nameHindi: string
  category: 'subsidy' | 'loan' | 'insurance' | 'training' | 'equipment' | 'welfare'
  description: string
  descriptionHindi: string
  eligibility: string[]
  eligibilityHindi: string[]
  benefits: string
  benefitsHindi: string
  applicationProcess: string[]
  applicationProcessHindi: string[]
  documents: string[]
  documentsHindi: string[]
  deadline: string
  contactInfo: string
  website: string
  amount: string
  status: 'active' | 'upcoming' | 'closed'
}

export default function SchemesPage() {
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const [language, setLanguage] = useState<'en' | 'hi'>('hi')
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    setUser(JSON.parse(userData))
    loadSchemes()
  }, [router])

  useEffect(() => {
    filterSchemes()
  }, [schemes, searchTerm, selectedCategory])

  const loadSchemes = () => {
    // Mock data - replace with actual API call
    const mockSchemes: Scheme[] = [
      {
        id: '1',
        name: 'PM-KISAN Scheme',
        nameHindi: 'प्रधानमंत्री किसान सम्मान निधि योजना',
        category: 'subsidy',
        description: 'Direct income support to farmers',
        descriptionHindi: 'किसानों को प्रत्यक्ष आय सहायता',
        eligibility: ['Small and marginal farmers', 'Land ownership documents required'],
        eligibilityHindi: ['छोटे और सीमांत किसान', 'भूमि स्वामित्व दस्तावेज आवश्यक'],
        benefits: '₹6,000 per year in 3 installments',
        benefitsHindi: '₹6,000 प्रति वर्ष 3 किस्तों में',
        applicationProcess: ['Visit PM-KISAN portal', 'Fill registration form', 'Upload documents', 'Submit application'],
        applicationProcessHindi: ['PM-KISAN पोर्टल पर जाएं', 'पंजीकरण फॉर्म भरें', 'दस्तावेज अपलोड करें', 'आवेदन जमा करें'],
        documents: ['Aadhaar Card', 'Bank Account Details', 'Land Records'],
        documentsHindi: ['आधार कार्ड', 'बैंक खाता विवरण', 'भूमि रिकॉर्ड'],
        deadline: 'No deadline - Ongoing',
        contactInfo: '1800-115-526',
        website: 'https://pmkisan.gov.in',
        amount: '₹6,000/year',
        status: 'active'
      },
      {
        id: '2',
        name: 'Pradhan Mantri Fasal Bima Yojana',
        nameHindi: 'प्रधानमंत्री फसल बीमा योजना',
        category: 'insurance',
        description: 'Crop insurance scheme for farmers',
        descriptionHindi: 'किसानों के लिए फसल बीमा योजना',
        eligibility: ['All farmers', 'Sharecroppers and tenant farmers eligible'],
        eligibilityHindi: ['सभी किसान', 'बटाईदार और किरायेदार किसान पात्र'],
        benefits: 'Up to 90% premium subsidy',
        benefitsHindi: '90% तक प्रीमियम सब्सिडी',
        applicationProcess: ['Contact nearest bank/CSC', 'Fill application form', 'Pay premium', 'Get policy document'],
        applicationProcessHindi: ['निकटतम बैंक/CSC से संपर्क करें', 'आवेदन फॉर्म भरें', 'प्रीमियम का भुगतान करें', 'पॉलिसी दस्तावेज प्राप्त करें'],
        documents: ['Aadhaar Card', 'Bank Account', 'Land Documents', 'Sowing Certificate'],
        documentsHindi: ['आधार कार्ड', 'बैंक खाता', 'भूमि दस्तावेज', 'बुआई प्रमाणपत्र'],
        deadline: 'Before sowing season',
        contactInfo: '1800-180-1551',
        website: 'https://pmfby.gov.in',
        amount: 'Varies by crop',
        status: 'active'
      },
      {
        id: '3',
        name: 'Kisan Credit Card',
        nameHindi: 'किसान क्रेडिट कार्ड',
        category: 'loan',
        description: 'Credit facility for farmers',
        descriptionHindi: 'किसानों के लिए ऋण सुविधा',
        eligibility: ['Farmers with land ownership', 'Tenant farmers with valid documents'],
        eligibilityHindi: ['भूमि स्वामित्व वाले किसान', 'वैध दस्तावेजों वाले किरायेदार किसान'],
        benefits: 'Low interest rate (4% per annum)',
        benefitsHindi: 'कम ब्याज दर (4% प्रति वर्ष)',
        applicationProcess: ['Visit bank branch', 'Fill KCC application', 'Submit documents', 'Get card after verification'],
        applicationProcessHindi: ['बैंक शाखा में जाएं', 'KCC आवेदन भरें', 'दस्तावेज जमा करें', 'सत्यापन के बाद कार्ड प्राप्त करें'],
        documents: ['Identity Proof', 'Address Proof', 'Land Documents', 'Income Certificate'],
        documentsHindi: ['पहचान प्रमाण', 'पता प्रमाण', 'भूमि दस्तावेज', 'आय प्रमाणपत्र'],
        deadline: 'No deadline - Ongoing',
        contactInfo: 'Contact your bank',
        website: 'https://kcc.gov.in',
        amount: 'Up to ₹3 lakh',
        status: 'active'
      },
      {
        id: '4',
        name: 'Soil Health Card Scheme',
        nameHindi: 'मृदा स्वास्थ्य कार्ड योजना',
        category: 'subsidy',
        description: 'Free soil testing and nutrient recommendations',
        descriptionHindi: 'मुफ्त मिट्टी परीक्षण और पोषक तत्व सिफारिशें',
        eligibility: ['All farmers', 'One card per 2.5 acres'],
        eligibilityHindi: ['सभी किसान', '2.5 एकड़ में एक कार्ड'],
        benefits: 'Free soil analysis and recommendations',
        benefitsHindi: 'मुफ्त मिट्टी विश्लेषण और सिफारिशें',
        applicationProcess: ['Contact agriculture officer', 'Provide soil sample', 'Get soil health card'],
        applicationProcessHindi: ['कृषि अधिकारी से संपर्क करें', 'मिट्टी का नमूना दें', 'मृदा स्वास्थ्य कार्ड प्राप्त करें'],
        documents: ['Land ownership proof', 'Aadhaar Card'],
        documentsHindi: ['भूमि स्वामित्व प्रमाण', 'आधार कार्ड'],
        deadline: 'No deadline - Ongoing',
        contactInfo: 'District Agriculture Officer',
        website: 'https://soilhealth.dac.gov.in',
        amount: 'Free',
        status: 'active'
      },
      {
        id: '5',
        name: 'PM Kusum Yojana',
        nameHindi: 'प्रधानमंत्री कुसुम योजना',
        category: 'equipment',
        description: 'Solar pump subsidy scheme',
        descriptionHindi: 'सोलर पंप सब्सिडी योजना',
        eligibility: ['Farmers and cooperatives', 'Water source availability required'],
        eligibilityHindi: ['किसान और सहकारी समितियां', 'जल स्रोत उपलब्धता आवश्यक'],
        benefits: '60% subsidy on solar pumps',
        benefitsHindi: 'सोलर पंप पर 60% सब्सिडी',
        applicationProcess: ['Apply through state nodal agency', 'Technical feasibility check', 'Installation after approval'],
        applicationProcessHindi: ['राज्य नोडल एजेंसी के माध्यम से आवेदन करें', 'तकनीकी व्यवहार्यता जांच', 'अनुमोदन के बाद स्थापना'],
        documents: ['Land documents', 'Water source certificate', 'Bank account details'],
        documentsHindi: ['भूमि दस्तावेज', 'जल स्रोत प्रमाणपत्र', 'बैंक खाता विवरण'],
        deadline: 'Check with state agency',
        contactInfo: 'State Renewable Energy Agency',
        website: 'https://kusum.gov.in',
        amount: 'Up to ₹4.5 lakh subsidy',
        status: 'active'
      }
    ]

    setSchemes(mockSchemes)
  }

  const filterSchemes = () => {
    let filtered = schemes

    if (searchTerm) {
      filtered = filtered.filter(scheme => 
        scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.nameHindi.includes(searchTerm) ||
        scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.descriptionHindi.includes(searchTerm)
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(scheme => scheme.category === selectedCategory)
    }

    setFilteredSchemes(filtered)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'subsidy': return <IndianRupee className="h-5 w-5" />
      case 'loan': return <FileText className="h-5 w-5" />
      case 'insurance': return <Heart className="h-5 w-5" />
      case 'training': return <GraduationCap className="h-5 w-5" />
      case 'equipment': return <Tractor className="h-5 w-5" />
      case 'welfare': return <Home className="h-5 w-5" />
      default: return <Sprout className="h-5 w-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'subsidy': return 'bg-green-100 text-green-800'
      case 'loan': return 'bg-blue-100 text-blue-800'
      case 'insurance': return 'bg-purple-100 text-purple-800'
      case 'training': return 'bg-yellow-100 text-yellow-800'
      case 'equipment': return 'bg-orange-100 text-orange-800'
      case 'welfare': return 'bg-pink-100 text-pink-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'upcoming': return 'bg-yellow-100 text-yellow-800'
      case 'closed': return 'bg-red-100 text-red-800'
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
                <FileText className="h-6 w-6 text-accent-500" />
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {language === 'hi' ? 'सरकारी योजनाएं' : 'Government Schemes'}
                  </h1>
                  <p className="text-xs text-gray-600">
                    {language === 'hi' ? 'किसानों के लिए सब्सिडी और योजनाएं' : 'Subsidies & Programs for Farmers'}
                  </p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="px-3 py-1 text-sm bg-accent-100 text-accent-800 rounded-lg hover:bg-accent-200"
            >
              {language === 'hi' ? 'English' : 'हिंदी'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'योजना खोजें...' : 'Search schemes...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">{language === 'hi' ? 'सभी श्रेणियां' : 'All Categories'}</option>
                <option value="subsidy">{language === 'hi' ? 'सब्सिडी' : 'Subsidy'}</option>
                <option value="loan">{language === 'hi' ? 'ऋण' : 'Loan'}</option>
                <option value="insurance">{language === 'hi' ? 'बीमा' : 'Insurance'}</option>
                <option value="training">{language === 'hi' ? 'प्रशिक्षण' : 'Training'}</option>
                <option value="equipment">{language === 'hi' ? 'उपकरण' : 'Equipment'}</option>
                <option value="welfare">{language === 'hi' ? 'कल्याण' : 'Welfare'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedScheme(scheme)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2 rounded-lg ${getCategoryColor(scheme.category)}`}>
                    {getCategoryIcon(scheme.category)}
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(scheme.status)}`}>
                      {scheme.status === 'active' ? (language === 'hi' ? 'सक्रिय' : 'Active') :
                       scheme.status === 'upcoming' ? (language === 'hi' ? 'आगामी' : 'Upcoming') :
                       (language === 'hi' ? 'बंद' : 'Closed')}
                    </span>
                    <span className="text-sm font-semibold text-primary-600">
                      {scheme.amount}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {language === 'hi' ? scheme.nameHindi : scheme.name}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {language === 'hi' ? scheme.descriptionHindi : scheme.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{language === 'hi' ? 'समय सीमा:' : 'Deadline:'} {scheme.deadline}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="line-clamp-1">
                      {language === 'hi' ? scheme.eligibilityHindi[0] : scheme.eligibility[0]}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="w-full text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center justify-center">
                    {language === 'hi' ? 'विवरण देखें' : 'View Details'}
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {language === 'hi' ? 'कोई योजना नहीं मिली' : 'No schemes found'}
            </h3>
            <p className="text-gray-600">
              {language === 'hi' ? 'अपनी खोज को बदलने की कोशिश करें' : 'Try adjusting your search criteria'}
            </p>
          </div>
        )}
      </div>

      {/* Scheme Details Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {language === 'hi' ? selectedScheme.nameHindi : selectedScheme.name}
                  </h2>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(selectedScheme.category)}`}>
                      {getCategoryIcon(selectedScheme.category)}
                      <span className="ml-2">
                        {language === 'hi' ? 
                          (selectedScheme.category === 'subsidy' ? 'सब्सिडी' :
                           selectedScheme.category === 'loan' ? 'ऋण' :
                           selectedScheme.category === 'insurance' ? 'बीमा' :
                           selectedScheme.category === 'training' ? 'प्रशिक्षण' :
                           selectedScheme.category === 'equipment' ? 'उपकरण' : 'कल्याण') :
                          selectedScheme.category.charAt(0).toUpperCase() + selectedScheme.category.slice(1)
                        }
                      </span>
                    </span>
                    <span className="text-lg font-semibold text-primary-600">
                      {selectedScheme.amount}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'विवरण' : 'Description'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'hi' ? selectedScheme.descriptionHindi : selectedScheme.description}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'लाभ' : 'Benefits'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'hi' ? selectedScheme.benefitsHindi : selectedScheme.benefits}
                    </p>
                  </div>

                  {/* Eligibility */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'पात्रता' : 'Eligibility'}
                    </h3>
                    <ul className="space-y-2">
                      {(language === 'hi' ? selectedScheme.eligibilityHindi : selectedScheme.eligibility).map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Application Process */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'आवेदन प्रक्रिया' : 'Application Process'}
                    </h3>
                    <ol className="space-y-2">
                      {(language === 'hi' ? selectedScheme.applicationProcessHindi : selectedScheme.applicationProcess).map((step, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-6 h-6 bg-primary-500 text-white text-sm rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Required Documents */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'आवश्यक दस्तावेज' : 'Required Documents'}
                    </h3>
                    <ul className="space-y-2">
                      {(language === 'hi' ? selectedScheme.documentsHindi : selectedScheme.documents).map((doc, index) => (
                        <li key={index} className="flex items-center">
                          <FileText className="h-4 w-4 text-primary-500 mr-3" />
                          <span className="text-gray-600">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {language === 'hi' ? 'संपर्क जानकारी' : 'Contact Information'}
                    </h3>
                    <div className="space-y-2">
                      <p className="text-gray-600">
                        <strong>{language === 'hi' ? 'हेल्पलाइन:' : 'Helpline:'}</strong> {selectedScheme.contactInfo}
                      </p>
                      <p className="text-gray-600">
                        <strong>{language === 'hi' ? 'समय सीमा:' : 'Deadline:'}</strong> {selectedScheme.deadline}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-4">
                <a
                  href={selectedScheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary text-center"
                >
                  {language === 'hi' ? 'आधिकारिक वेबसाइट पर जाएं' : 'Visit Official Website'}
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="flex-1 btn-secondary text-center"
                >
                  {language === 'hi' ? 'बंद करें' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

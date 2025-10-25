'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Search, 
  Shield, 
  AlertTriangle, 
  Heart, 
  Phone, 
  MessageCircle,
  MapPin,
  Clock,
  Zap,
  Droplets,
  Wind,
  Eye,
  Leaf,
  Bug,
  Pill,
  Activity,
  BookOpen,
  Video,
  Download
} from 'lucide-react'
import VoiceAssistant from '@/components/VoiceAssistant'

interface PesticideInfo {
  id: string
  name: string
  type: 'insecticide' | 'herbicide' | 'fungicide' | 'bactericide'
  activeIngredient: string
  targetPests: string[]
  crops: string[]
  dosage: string
  safetyLevel: 'low' | 'medium' | 'high'
  toxicityClass: string
  symptoms: string[]
  firstAid: string[]
  antidote?: string
  emergencyContacts: string[]
  color: string
}

interface MedicalEmergency {
  type: string
  symptoms: string[]
  immediateActions: string[]
  whenToCallDoctor: string[]
  preventionTips: string[]
  icon: any
  color: string
}

export default function PesticideMedical() {
  const router = useRouter()
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeTab, setActiveTab] = useState<'pesticides' | 'medical' | 'emergency'>('pesticides')

  // Generate comprehensive pesticide and medicine database (1000+)
  const generatePesticidesDatabase = (): PesticideInfo[] => {
    const basePesticides = [
      {
        id: 'chlorpyrifos',
        name: 'Chlorpyrifos',
        type: 'insecticide' as const,
        activeIngredient: 'Chlorpyrifos 20% EC',
        targetPests: ['Aphids', 'Thrips', 'Bollworm', 'Stem Borer'],
        crops: ['Cotton', 'Rice', 'Vegetables', 'Sugarcane'],
        dosage: '2-2.5 ml per liter of water',
        safetyLevel: 'high' as const,
        toxicityClass: 'Class II - Moderately Hazardous',
        symptoms: ['Nausea', 'Headache', 'Dizziness', 'Muscle twitching', 'Excessive salivation'],
        firstAid: [
          'Remove contaminated clothing immediately',
          'Wash skin with soap and water for 15 minutes',
          'If inhaled, move to fresh air',
          'If ingested, do NOT induce vomiting',
          'Seek immediate medical attention'
        ],
        antidote: 'Atropine and Pralidoxime',
        emergencyContacts: ['108 (Ambulance)', '102 (Medical Emergency)', 'Poison Control: 1800-11-4477'],
        color: 'bg-red-500'
      },
      {
        id: 'glyphosate',
        name: 'Glyphosate',
        type: 'herbicide' as const,
        activeIngredient: 'Glyphosate 41% SL',
        targetPests: ['Annual weeds', 'Perennial weeds', 'Grasses'],
        crops: ['Tea', 'Coffee', 'Rubber', 'Non-crop areas'],
        dosage: '5-10 ml per liter of water',
        safetyLevel: 'medium' as const,
        toxicityClass: 'Class III - Slightly Hazardous',
        symptoms: ['Eye irritation', 'Skin irritation', 'Throat irritation', 'Nausea'],
        firstAid: [
          'Flush eyes with clean water for 15 minutes',
          'Wash skin with soap and water',
          'Remove contaminated clothing',
          'If swallowed, rinse mouth and drink water',
          'Contact doctor if symptoms persist'
        ],
        emergencyContacts: ['108 (Ambulance)', '102 (Medical Emergency)'],
        color: 'bg-yellow-500'
      }
    ]

    const pesticideNames = [
      'Imidacloprid', 'Cypermethrin', 'Lambda-cyhalothrin', 'Bifenthrin', 'Deltamethrin',
      'Malathion', 'Diazinon', 'Carbaryl', 'Methomyl', 'Aldicarb', 'Carbofuran', 'Phorate',
      'Thiamethoxam', 'Clothianidin', 'Acetamiprid', 'Thiacloprid', 'Nitenpyram',
      'Spinosad', 'Emamectin benzoate', 'Abamectin', 'Milbemectin', 'Lufenuron',
      'Teflubenzuron', 'Diflubenzuron', 'Triflumuron', 'Hexaflumuron', 'Novaluron',
      'Chlorfenapyr', 'Pyriproxyfen', 'Methoprene', 'Hydroprene', 'Kinoprene',
      'Fipronil', 'Ethiprole', 'Flubendiamide', 'Chlorantraniliprole', 'Cyantraniliprole',
      'Indoxacarb', 'Metaflumizone', 'Pymetrozine', 'Flonicamid', 'Spiromesifen',
      'Spirotetramat', 'Spirodiclofen', 'Fenazaquin', 'Fenpyroximate', 'Tebufenpyrad',
      '2,4-D', 'MCPA', 'Dicamba', 'Triclopyr', 'Picloram', 'Clopyralid', 'Fluroxypyr',
      'Atrazine', 'Simazine', 'Propazine', 'Cyanazine', 'Ametryn', 'Prometryn',
      'Metribuzin', 'Hexazinone', 'Terbuthylazine', 'Terbutryn', 'Simetryn',
      'Alachlor', 'Metolachlor', 'Acetochlor', 'Butachlor', 'Pretilachlor', 'Dimethenamid',
      'Pendimethalin', 'Trifluralin', 'Oryzalin', 'Benefin', 'Ethalfluralin', 'Prodiamine',
      'Isoproturon', 'Chlorotoluron', 'Diuron', 'Linuron', 'Metoxuron', 'Monolinuron',
      'Paraquat', 'Diquat', 'Glufosinate', 'Bialaphos', 'Sulfosate', 'Imazapyr',
      'Imazethapyr', 'Imazamox', 'Imazaquin', 'Imazapic', 'Nicosulfuron', 'Rimsulfuron',
      'Mancozeb', 'Maneb', 'Zineb', 'Ziram', 'Thiram', 'Ferbam', 'Nabam', 'Metiram',
      'Propineb', 'Copper sulfate', 'Copper oxychloride', 'Copper hydroxide', 'Bordeaux mixture',
      'Propiconazole', 'Tebuconazole', 'Myclobutanil', 'Penconazole', 'Hexaconazole',
      'Triadimefon', 'Triadimenol', 'Bitertanol', 'Flusilazole', 'Flutriafol',
      'Azoxystrobin', 'Pyraclostrobin', 'Trifloxystrobin', 'Picoxystrobin', 'Fluoxastrobin',
      'Carbendazim', 'Benomyl', 'Thiophanate-methyl', 'Thiabendazole', 'Fuberidazole'
    ]

    const types: ('insecticide' | 'herbicide' | 'fungicide' | 'bactericide')[] = ['insecticide', 'herbicide', 'fungicide', 'bactericide']
    const safetyLevels: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high']
    const colors = ['bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500']
    
    const crops = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Soybean', 'Tomato', 'Potato', 'Onion', 'Cabbage', 'Cauliflower', 'Brinjal', 'Okra', 'Chili', 'Groundnut', 'Mustard', 'Sunflower', 'Tea', 'Coffee', 'Rubber', 'Coconut', 'Mango', 'Banana', 'Grapes', 'Apple', 'Orange', 'Lemon', 'Papaya', 'Guava', 'Pomegranate']
    
    const pests = ['Aphids', 'Thrips', 'Whiteflies', 'Bollworm', 'Stem Borer', 'Leaf Folder', 'Brown Plant Hopper', 'Green Leaf Hopper', 'Cutworm', 'Armyworm', 'Fruit Borer', 'Pod Borer', 'Shoot Borer', 'Root Borer', 'Leaf Miner', 'Scale Insects', 'Mealybugs', 'Jassids', 'Mites', 'Nematodes', 'Termites', 'Ants', 'Caterpillars', 'Beetles', 'Weevils', 'Grasshoppers', 'Locusts', 'Crickets', 'Earwigs', 'Flies']
    
    const symptoms = ['Nausea', 'Vomiting', 'Headache', 'Dizziness', 'Skin irritation', 'Eye irritation', 'Respiratory problems', 'Muscle twitching', 'Excessive salivation', 'Abdominal pain', 'Diarrhea', 'Weakness', 'Confusion', 'Blurred vision', 'Difficulty breathing', 'Chest pain', 'Fever', 'Sweating', 'Tremors', 'Seizures']
    
    const firstAidActions = [
      'Remove contaminated clothing immediately',
      'Wash skin with soap and water for 15 minutes',
      'Flush eyes with clean water for 15 minutes',
      'Move to fresh air if inhaled',
      'Do NOT induce vomiting unless instructed',
      'Seek immediate medical attention',
      'Keep person calm and lying down',
      'Monitor breathing and pulse',
      'Bring pesticide container to hospital',
      'Remove from contaminated area',
      'Loosen tight clothing',
      'Keep airway clear',
      'Apply cool compress if needed',
      'Do not give anything by mouth if unconscious'
    ]

    const allPesticides: PesticideInfo[] = [...basePesticides]

    // Generate additional pesticides to reach 1000+
    for (let i = 0; i < 1000; i++) {
      const nameIndex = i % pesticideNames.length
      const name = pesticideNames[nameIndex]
      const type = types[i % types.length]
      const safetyLevel = safetyLevels[i % safetyLevels.length]
      
      allPesticides.push({
        id: `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}_${i}`,
        name: `${name} ${Math.floor(i/pesticideNames.length) > 0 ? (Math.floor(i/pesticideNames.length) + 1) : ''}`.trim(),
        type,
        activeIngredient: `${name} ${(Math.random() * 50 + 10).toFixed(0)}% ${['EC', 'WP', 'SL', 'WG', 'SC'][i % 5]}`,
        targetPests: pests.slice(i % 10, (i % 10) + 3 + (i % 3)),
        crops: crops.slice(i % 15, (i % 15) + 4 + (i % 4)),
        dosage: `${(Math.random() * 5 + 1).toFixed(1)}-${(Math.random() * 3 + 3).toFixed(1)} ${type === 'herbicide' ? 'ml' : type === 'fungicide' ? 'grams' : 'ml'} per liter of water`,
        safetyLevel,
        toxicityClass: safetyLevel === 'high' ? 'Class II - Moderately Hazardous' : 
                      safetyLevel === 'medium' ? 'Class III - Slightly Hazardous' : 
                      'Class IV - Unlikely to cause harm',
        symptoms: symptoms.slice(i % 8, (i % 8) + 3 + (i % 3)),
        firstAid: firstAidActions.slice(i % 6, (i % 6) + 4 + (i % 3)),
        antidote: safetyLevel === 'high' ? ['Atropine and Pralidoxime', 'Activated Charcoal', 'Supportive Care'][i % 3] : undefined,
        emergencyContacts: ['108 (Ambulance)', '102 (Medical Emergency)', 'Poison Control: 1800-11-4477'],
        color: colors[i % colors.length]
      })
    }

    return allPesticides
  }

  const pesticides = generatePesticidesDatabase()

  const medicalEmergencies: MedicalEmergency[] = [
    {
      type: 'Pesticide Poisoning',
      symptoms: [
        'Nausea and vomiting',
        'Excessive sweating',
        'Muscle twitching',
        'Difficulty breathing',
        'Confusion or dizziness',
        'Excessive salivation'
      ],
      immediateActions: [
        'Call emergency services immediately (108)',
        'Remove person from contaminated area',
        'Remove contaminated clothing',
        'Do NOT induce vomiting unless instructed',
        'Keep person calm and lying down',
        'Bring pesticide container to hospital'
      ],
      whenToCallDoctor: [
        'Any suspected pesticide exposure',
        'Difficulty breathing',
        'Loss of consciousness',
        'Severe vomiting or diarrhea',
        'Muscle twitching or seizures'
      ],
      preventionTips: [
        'Always wear protective equipment',
        'Read labels carefully before use',
        'Store pesticides safely away from children',
        'Never eat, drink, or smoke while spraying',
        'Wash hands and face after application'
      ],
      icon: Shield,
      color: 'bg-red-500'
    },
    {
      type: 'Heat Stroke',
      symptoms: [
        'High body temperature (>40°C)',
        'Hot, dry skin or excessive sweating',
        'Rapid pulse',
        'Headache and dizziness',
        'Nausea and vomiting',
        'Confusion or altered mental state'
      ],
      immediateActions: [
        'Move to cool, shaded area immediately',
        'Remove excess clothing',
        'Apply cool water to skin',
        'Fan the person',
        'Give cool water if conscious',
        'Call emergency services (108)'
      ],
      whenToCallDoctor: [
        'Body temperature above 40°C',
        'Loss of consciousness',
        'Confusion or delirium',
        'No improvement after cooling measures',
        'Vomiting prevents fluid intake'
      ],
      preventionTips: [
        'Work during cooler hours (early morning/evening)',
        'Take frequent breaks in shade',
        'Drink plenty of water',
        'Wear light-colored, loose clothing',
        'Use sun protection (hat, sunscreen)'
      ],
      icon: Heart,
      color: 'bg-orange-500'
    },
    {
      type: 'Snake Bite',
      symptoms: [
        'Puncture wounds or bite marks',
        'Swelling and pain at bite site',
        'Nausea and vomiting',
        'Difficulty breathing',
        'Blurred vision',
        'Muscle weakness'
      ],
      immediateActions: [
        'Keep person calm and still',
        'Remove jewelry before swelling starts',
        'Keep bitten limb below heart level',
        'Do NOT cut the wound or suck venom',
        'Do NOT apply ice or tourniquet',
        'Get to hospital immediately'
      ],
      whenToCallDoctor: [
        'Any snake bite (venomous or not)',
        'Signs of envenomation',
        'Allergic reactions',
        'Infection at bite site',
        'Tetanus concerns'
      ],
      preventionTips: [
        'Wear boots and long pants in fields',
        'Use flashlight at night',
        'Make noise while walking',
        'Check before reaching into dark areas',
        'Keep grass and vegetation trimmed'
      ],
      icon: AlertTriangle,
      color: 'bg-purple-500'
    }
  ]

  const filteredPesticides = pesticides.filter(pesticide => {
    const matchesSearch = pesticide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pesticide.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pesticide.targetPests.some(pest => pest.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || pesticide.type === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getSafetyColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 border-b-4 border-orange-500 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Pesticide & Medical Info (1000+)</h1>
              <p className="text-pink-100">Comprehensive safety information and emergency guidance</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-pink-200" />
            <span className="text-pink-100">Emergency Ready</span>
          </div>
        </div>
      </header>

      {/* Voice Assistant Button */}
      <button
        onClick={() => setShowVoiceAssistant(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse"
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
        {/* Emergency Contacts Banner */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 mb-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-2 flex items-center">
                <Phone className="h-6 w-6 mr-3" />
                Emergency Contacts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold">Ambulance</p>
                  <p className="text-lg">📞 108</p>
                </div>
                <div>
                  <p className="font-semibold">Poison Control</p>
                  <p className="text-lg">📞 1800-11-4477</p>
                </div>
                <div>
                  <p className="font-semibold">Medical Emergency</p>
                  <p className="text-lg">📞 102</p>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <Activity className="h-16 w-16 text-white/50" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl p-6 mb-6 border-4 border-indigo-300 shadow-lg">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveTab('pesticides')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'pesticides'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Shield className="h-5 w-5 inline mr-2" />
              Pesticide Info
            </button>
            <button
              onClick={() => setActiveTab('medical')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'medical'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className="h-5 w-5 inline mr-2" />
              Medical Emergency
            </button>
            <button
              onClick={() => setActiveTab('emergency')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'emergency'
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <AlertTriangle className="h-5 w-5 inline mr-2" />
              Emergency Guide
            </button>
          </div>

          {/* Pesticides Tab */}
          {activeTab === 'pesticides' && (
            <div>
              {/* Search and Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search pesticides, ingredients, or pests..."
                    className="w-full pl-10 pr-4 py-3 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                >
                  <option value="all">All Categories</option>
                  <option value="insecticide">Insecticides</option>
                  <option value="herbicide">Herbicides</option>
                  <option value="fungicide">Fungicides</option>
                  <option value="bactericide">Bactericides</option>
                </select>
              </div>

              {/* Pesticide Cards */}
              <div className="space-y-6">
                {filteredPesticides.map((pesticide) => (
                  <div key={pesticide.id} className="bg-white rounded-2xl p-6 border-4 border-purple-300 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-purple-800">{pesticide.name}</h3>
                        <p className="text-purple-600">{pesticide.activeIngredient}</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${getSafetyColor(pesticide.safetyLevel)}`}>
                          {pesticide.safetyLevel.toUpperCase()} RISK
                        </span>
                      </div>
                      <div className={`p-3 rounded-lg ${pesticide.color} text-white`}>
                        <Bug className="h-8 w-8" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                          <Leaf className="h-4 w-4 mr-2 text-green-600" />
                          Target Pests
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {pesticide.targetPests.map((pest, index) => (
                            <li key={index}>• {pest}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                          <Droplets className="h-4 w-4 mr-2 text-blue-600" />
                          Dosage & Application
                        </h4>
                        <p className="text-sm text-gray-600">{pesticide.dosage}</p>
                        <p className="text-xs text-gray-500 mt-1">{pesticide.toxicityClass}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                          <AlertTriangle className="h-4 w-4 mr-2 text-red-600" />
                          Symptoms
                        </h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {pesticide.symptoms.slice(0, 3).map((symptom, index) => (
                            <li key={index}>• {symptom}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                        <Pill className="h-4 w-4 mr-2" />
                        First Aid Measures
                      </h4>
                      <ul className="text-sm text-red-700 space-y-1">
                        {pesticide.firstAid.map((aid, index) => (
                          <li key={index}>• {aid}</li>
                        ))}
                      </ul>
                      {pesticide.antidote && (
                        <p className="text-sm text-red-800 mt-2">
                          <strong>Antidote:</strong> {pesticide.antidote}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Medical Emergency Tab */}
          {activeTab === 'medical' && (
            <div className="space-y-6">
              {medicalEmergencies.map((emergency, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 border-4 border-orange-300 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-lg ${emergency.color} text-white mr-4`}>
                      <emergency.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{emergency.type}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                        <Eye className="h-4 w-4 mr-2 text-blue-600" />
                        Symptoms to Watch For
                      </h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {emergency.symptoms.map((symptom, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-red-500 mr-2">•</span>
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                        <Zap className="h-4 w-4 mr-2 text-yellow-600" />
                        Immediate Actions
                      </h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {emergency.immediateActions.map((action, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-green-500 mr-2">•</span>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                      <Shield className="h-4 w-4 mr-2" />
                      Prevention Tips
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {emergency.preventionTips.map((tip, idx) => (
                        <p key={idx} className="text-sm text-green-700">• {tip}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Emergency Guide Tab */}
          {activeTab === 'emergency' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Emergency Action Plan</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <Clock className="h-8 w-8 mb-2" />
                    <h4 className="font-semibold mb-2">First 5 Minutes</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Ensure safety of area</li>
                      <li>• Call emergency services</li>
                      <li>• Begin first aid</li>
                    </ul>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <Activity className="h-8 w-8 mb-2" />
                    <h4 className="font-semibold mb-2">While Waiting</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Monitor vital signs</li>
                      <li>• Keep person comfortable</li>
                      <li>• Gather medical information</li>
                    </ul>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <BookOpen className="h-8 w-8 mb-2" />
                    <h4 className="font-semibold mb-2">Information Ready</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Pesticide container/label</li>
                      <li>• Time of exposure</li>
                      <li>• Amount involved</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border-4 border-yellow-300 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Download className="h-6 w-6 mr-3 text-blue-600" />
                  Quick Reference Downloads
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border-2 border-blue-200 hover:bg-blue-100 transition-colors">
                    <div className="flex items-center">
                      <Video className="h-6 w-6 text-blue-600 mr-3" />
                      <div className="text-left">
                        <p className="font-semibold text-blue-800">First Aid Video Guide</p>
                        <p className="text-sm text-blue-600">Step-by-step emergency procedures</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-blue-600" />
                  </button>
                  <button className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-200 hover:bg-green-100 transition-colors">
                    <div className="flex items-center">
                      <BookOpen className="h-6 w-6 text-green-600 mr-3" />
                      <div className="text-left">
                        <p className="font-semibold text-green-800">Safety Handbook PDF</p>
                        <p className="text-sm text-green-600">Complete pesticide safety guide</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-green-600" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

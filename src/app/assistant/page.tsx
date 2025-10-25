'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  MessageCircle, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  Bot,
  User,
  Loader2,
  Settings
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  isAudio?: boolean
  confidence?: number
  sources?: string[]
  followUpSuggestions?: string[]
  relatedTopics?: string[]
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [language, setLanguage] = useState('en-IN')
  
  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<any>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('krishimitra_user')
    if (!userData) {
      router.push('/')
      return
    }
    setUser(JSON.parse(userData))

    // Check for speech recognition support
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = language

        recognitionRef.current.onresult = (event: any) => {
          let transcript = ''
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              transcript += event.results[i][0].transcript
            }
          }
          if (transcript) {
            setInputText(transcript.trim())
          }
        }

        recognitionRef.current.onstart = () => {
          setIsListening(true)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          if (event.error === 'not-allowed') {
            alert('माइक्रोफोन की अनुमति दें / Please allow microphone access')
          }
        }

        setSpeechSupported(true)
      }
    }

    // Setup speech synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis
    }

    // Add welcome message
    addMessage('assistant', 'नमस्ते! मैं आपकी व्यक्तिगत कृषि सलाहकार हूं। मैं आपकी खेती से जुड़े सभी सवालों में मदद कर सकती हूं। आप मुझसे बात कर सकते हैं या टाइप कर सकते हैं। 🌾')
  }, [router])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const addMessage = (type: 'user' | 'assistant', content: string, isAudio = false, metadata?: any) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      isAudio,
      confidence: metadata?.confidence,
      sources: metadata?.sources,
      followUpSuggestions: metadata?.followUpSuggestions,
      relatedTopics: metadata?.relatedTopics
    }
    setMessages(prev => [...prev, newMessage])
  }

  const startListening = () => {
    if (!recognitionRef.current || isListening) return

    try {
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.maxAlternatives = 1
      recognitionRef.current.start()
      setIsListening(true)
    } catch (error) {
      console.error('Speech recognition error:', error)
      setIsListening(false)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
  }

  const speak = (text: string) => {
    if (synthRef.current && 'speechSynthesis' in window) {
      synthRef.current.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      
      // Set voice based on language detection
      const voices = synthRef.current.getVoices()
      const isHindi = /[\u0900-\u097F]/.test(text) // Devanagari script detection
      
      let selectedVoice = null
      
      if (isHindi) {
        // Try to find Hindi voice
        selectedVoice = voices.find((voice: any) => 
          voice.lang.includes('hi') || 
          voice.name.toLowerCase().includes('hindi') ||
          voice.name.toLowerCase().includes('india')
        )
        utterance.lang = 'hi-IN'
      } else {
        // Find English voice, preferably female
        selectedVoice = voices.find((voice: any) => 
          (voice.lang.includes('en') && (
            voice.name.toLowerCase().includes('female') || 
            voice.name.toLowerCase().includes('zira') ||
            voice.name.toLowerCase().includes('hazel') ||
            voice.name.toLowerCase().includes('aria') ||
            voice.name.toLowerCase().includes('samantha') ||
            voice.name.toLowerCase().includes('susan') ||
            voice.name.toLowerCase().includes('karen') ||
            voice.name.toLowerCase().includes('victoria')
          ))
        ) || voices.find((voice: any) => voice.lang.includes('en') && voice.name.toLowerCase().includes('female'))
        || voices.find((voice: any) => voice.lang.includes('en'))
        utterance.lang = 'en-US'
      }
      
      if (selectedVoice) {
        utterance.voice = selectedVoice
      }
      
      utterance.rate = 0.8
      utterance.pitch = 1.2
      utterance.volume = 1
      
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      
      synthRef.current.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  const handleVoiceInput = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  const generateResponse = async (userMessage: string): Promise<any> => {
    try {
      // Enhanced Gemini AI API call with context
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          language: language,
          userLocation: user?.location || 'India',
          season: getCurrentSeason(),
          soilType: user?.soilType || 'Not specified',
          previousQuestions: messages.filter(m => m.type === 'user').slice(-3).map(m => m.content)
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        return {
          response: data.response,
          confidence: data.confidence || 0.95,
          sources: data.sources || ['Gemini AI'],
          followUpSuggestions: data.followUpSuggestions || [],
          relatedTopics: data.relatedTopics || []
        }
      } else {
        // Fallback to enhanced local responses
        return {
          response: getLocalResponse(userMessage),
          confidence: 0.8,
          sources: ['KrishiMitra Local'],
          followUpSuggestions: [],
          relatedTopics: []
        }
      }
    } catch (error) {
      console.error('AI Assistant error:', error)
      return {
        response: getLocalResponse(userMessage),
        confidence: 0.7,
        sources: ['KrishiMitra Local'],
        followUpSuggestions: [],
        relatedTopics: []
      }
    }
  }

  const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1
    if (month >= 3 && month <= 6) return 'Summer/Pre-Kharif'
    if (month >= 7 && month <= 10) return 'Kharif/Monsoon'
    return 'Rabi/Winter'
  }

  const getLocalResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    
    // Specific wheat farming responses
    if (message.includes('गेहूं') && (message.includes('मिट्टी') || message.includes('soil'))) {
      return "गेहूं की खेती के लिए दोमट मिट्टी सबसे अच्छी होती है। मिट्टी का pH 6.0 से 7.5 के बीच होना चाहिए। अच्छी जल निकासी वाली उपजाऊ मिट्टी में गेहूं की अच्छी पैदावार होती है। बुआई से पहले मिट्टी की जांच जरूर कराएं।"
    }
    
    if (message.includes('गेहूं') && (message.includes('किस्म') || message.includes('variety') || message.includes('बीज'))) {
      return "गेहूं की प्रमुख किस्में: HD-2967, HD-3086, PBW-725, DBW-187, और WH-147। आपके क्षेत्र के अनुसार किस्म चुनें। सिंचित क्षेत्र के लिए HD-2967 और असिंचित के लिए HD-3086 अच्छी है।"
    }
    
    if (message.includes('गेहूं') && (message.includes('बुआई') || message.includes('sowing'))) {
      return "गेहूं की बुआई नवंबर के दूसरे पखवाड़े से दिसंबर के पहले सप्ताह तक करें। बीज दर 100-125 किलो प्रति हेक्टेयर रखें। कतार से कतार की दूरी 20-23 सेमी रखें।"
    }
    
    if (message.includes('गेहूं') && (message.includes('खाद') || message.includes('fertilizer'))) {
      return "गेहूं में NPK खाद: नाइट्रोजन 120 किलो, फास्फोरस 60 किलो, पोटाश 40 किलो प्रति हेक्टेयर। बुआई के समय DAP और यूरिया डालें। टॉप ड्रेसिंग 21 और 40 दिन बाद करें।"
    }
    
    if (message.includes('गेहूं') && (message.includes('सिंचाई') || message.includes('irrigation'))) {
      return "गेहूं में 4-6 सिंचाई की जरूरत होती है। पहली सिंचाई बुआई के 20-25 दिन बाद, दूसरी 40-45 दिन बाद, तीसरी 60-65 दिन बाद करें। फूल आने और दाना भरने के समय पानी की कमी न होने दें।"
    }
    
    // Rice farming responses
    if (message.includes('धान') || message.includes('चावल') || message.includes('rice')) {
      return "धान की खेती के लिए चिकनी दोमट मिट्टी अच्छी होती है। खेत में 2-5 सेमी पानी भरा रहना चाहिए। प्रमुख किस्में: पूसा बासमती 1121, PR-126, पूसा-44। रोपाई जून-जुलाई में करें।"
    }
    
    // Cotton farming responses  
    if (message.includes('कपास') || message.includes('cotton')) {
      return "कपास के लिए काली कपासी मिट्टी सबसे अच्छी है। बुआई मई-जून में करें। प्रमुख किस्में: Bt कॉटन, RCH-659, MRC-7017। कतार से कतार की दूरी 67.5 सेमी रखें।"
    }
    
    // Enhanced AI response system with more comprehensive keyword matching
    const responses = {
      'weather': 'आज का मौसम आपकी खेती के लिए अच्छा है। तापमान 28°C है और हवा की गति 12 km/h है। कल बारिश की संभावना है, इसलिए आज ही छिड़काव का काम पूरा कर लें।',
      'crop': 'कृपया बताएं कि आप किस फसल के बारे में जानना चाहते हैं? मैं गेहूं, धान, कपास, सोयाबीन, मक्का, चना आदि सभी फसलों की विस्तृत जानकारी दे सकती हूं।',
      'pest': 'कीट-रोग की पहचान के लिए पेस्ट डिटेक्टर का उपयोग करें। सामान्य उपचार: नीम का तेल 5ml/लीटर, ट्राइकोडर्मा, NPV का छिड़काव करें।',
      'price': 'आज के मंडी भाव: गेहूं ₹2,115/क्विंटल, धान ₹1,890/क्विंटल, सोयाबीन ₹4,225/क्विंटल। विस्तृत भाव के लिए मार्केट प्राइस सेक्शन देखें।',
      'fertilizer': 'आपकी फसल के लिए यूरिया 50 kg, DAP 25 kg प्रति एकड़ की दर से डालें। मिट्टी में नमी होने पर ही डालें।',
      'irrigation': 'इस मौसम में सप्ताह में दो बार सिंचाई करें। सुबह या शाम के समय पानी दें।',
      'general': 'मैं आपका कृषि सहायक हूं। मैं आपकी खेती से जुड़े सभी सवालों में मदद कर सकता हूं। आप मुझसे मौसम, फसल, कीट-रोग, मंडी भाव, खाद-उर्वरक, सिंचाई आदि के बारे में पूछ सकते हैं।'
    }

    const lowerMessage = userMessage.toLowerCase()
    const hindiMessage = userMessage
    
    // Weather related keywords
    if (lowerMessage.includes('मौसम') || lowerMessage.includes('weather') || 
        lowerMessage.includes('बारिश') || lowerMessage.includes('rain') ||
        lowerMessage.includes('तापमान') || lowerMessage.includes('temperature')) {
      return responses.weather
    } 
    // Crop related keywords
    else if (lowerMessage.includes('फसल') || lowerMessage.includes('crop') || 
             lowerMessage.includes('बुआई') || lowerMessage.includes('sowing') ||
             lowerMessage.includes('गेहूं') || lowerMessage.includes('wheat') ||
             lowerMessage.includes('धान') || lowerMessage.includes('rice') ||
             lowerMessage.includes('मक्का') || lowerMessage.includes('corn')) {
      return responses.crop
    } 
    // Pest and disease related keywords
    else if (lowerMessage.includes('कीट') || lowerMessage.includes('pest') || 
             lowerMessage.includes('रोग') || lowerMessage.includes('disease') ||
             lowerMessage.includes('धब्बे') || lowerMessage.includes('spots') ||
             lowerMessage.includes('पत्ती') || lowerMessage.includes('leaf')) {
      return responses.pest
    } 
    // Price related keywords
    else if (lowerMessage.includes('भाव') || lowerMessage.includes('price') || 
             lowerMessage.includes('मंडी') || lowerMessage.includes('market') ||
             lowerMessage.includes('दाम') || lowerMessage.includes('rate')) {
      return responses.price
    } 
    // Fertilizer related keywords
    else if (lowerMessage.includes('खाद') || lowerMessage.includes('fertilizer') || 
             lowerMessage.includes('उर्वरक') || lowerMessage.includes('urea') ||
             lowerMessage.includes('यूरिया') || lowerMessage.includes('dap')) {
      return responses.fertilizer
    } 
    // Irrigation related keywords
    else if (lowerMessage.includes('सिंचाई') || lowerMessage.includes('irrigation') || 
             lowerMessage.includes('पानी') || lowerMessage.includes('water') ||
             lowerMessage.includes('सिंचाई') || lowerMessage.includes('watering')) {
      return responses.irrigation
    }
    // Greeting and general questions
    else if (lowerMessage.includes('हैलो') || lowerMessage.includes('hello') ||
             lowerMessage.includes('नमस्ते') || lowerMessage.includes('namaste') ||
             lowerMessage.includes('हाय') || lowerMessage.includes('hi') ||
             lowerMessage.includes('कैसे') || lowerMessage.includes('how') ||
             lowerMessage.includes('क्या') || lowerMessage.includes('what') ||
             lowerMessage.includes('कौन') || lowerMessage.includes('who')) {
      return responses.general
    }
    // Default response for any other question
    else {
      return `धन्यवाद आपके सवाल "${userMessage}" के लिए। मैं आपका व्यक्तिगत कृषि सलाहकार हूं और मैं निम्नलिखित विषयों में आपकी सहायता कर सकता हूं:

🌤️ मौसम की जानकारी
🌾 फसल की सलाह  
🐛 कीट-रोग की पहचान
💰 मंडी भाव
🧪 खाद-उर्वरक
💧 सिंचाई

कृपया अपना प्रश्न पूछें, मैं आपकी सहायता करने के लिए तैयार हूं।`
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage = inputText.trim()
    setInputText('')
    
    // Add user message
    addMessage('user', userMessage)
    setIsLoading(true)

    try {
      // Generate enhanced AI response with metadata
      const aiResponse = await generateResponse(userMessage)
      
      setTimeout(() => {
        addMessage('assistant', aiResponse.response, false, {
          confidence: aiResponse.confidence,
          sources: aiResponse.sources,
          followUpSuggestions: aiResponse.followUpSuggestions,
          relatedTopics: aiResponse.relatedTopics
        })
        setIsLoading(false)
        
        // Auto-speak response if in Hindi
        if (language === 'hi-IN' || aiResponse.response.includes('है') || aiResponse.response.includes('हूं')) {
          setTimeout(() => speak(aiResponse.response), 500)
        }
      }, 1000)
    } catch (error) {
      setIsLoading(false)
      addMessage('assistant', 'माफ करें, मुझे कुछ तकनीकी समस्या हो रही है। कृपया दोबारा कोशिश करें।')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const quickQuestions = [
    'आज का मौसम कैसा है?',
    'गेहूं की बुआई कब करें?',
    'पत्तियों पर धब्बे क्यों हैं?',
    'आज का मंडी भाव क्या है?',
    'कौन सी खाद डालूं?',
    'कितनी सिंचाई करें?'
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-6 w-6 text-accent-500" />
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Agricultural Assistant 🌾</h1>
                  <p className="text-xs text-gray-600">Your Personal Farming Advisor</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="hi-IN">हिंदी</option>
                <option value="en-IN">English</option>
              </select>
              <button
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                title="Settings"
              >
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-xl shadow-sm border h-full flex flex-col">
          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <Bot className="h-16 w-16 text-accent-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Agricultural Assistant 🌾
                </h3>
                <p className="text-gray-600 mb-6">
                  Your Personal Farming Advisor - Ask questions in Hindi and English
                </p>
                
                {/* Quick Questions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInputText(question)}
                      className="p-3 text-sm bg-accent-50 text-accent-800 rounded-lg hover:bg-accent-100 transition-colors text-left"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-xs sm:max-w-md lg:max-w-lg ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-accent-500 text-white'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  
                  <div className={`rounded-lg px-4 py-2 ${
                    message.type === 'user'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    
                    {/* Enhanced AI metadata for assistant messages */}
                    {message.type === 'assistant' && message.confidence && (
                      <div className="mt-3 space-y-2">
                        {/* Confidence and Sources */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-600">Confidence:</span>
                            <div className="flex items-center space-x-1">
                              <div className="w-12 h-1.5 bg-gray-300 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-green-500 rounded-full transition-all"
                                  style={{ width: `${(message.confidence || 0) * 100}%` }}
                                />
                              </div>
                              <span className="text-green-600 font-medium">
                                {Math.round((message.confidence || 0) * 100)}%
                              </span>
                            </div>
                          </div>
                          {message.sources && message.sources.length > 0 && (
                            <div className="text-gray-500">
                              <span className="text-xs">Sources: {message.sources.join(', ')}</span>
                            </div>
                          )}
                        </div>

                        {/* Follow-up suggestions */}
                        {message.followUpSuggestions && message.followUpSuggestions.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-gray-600 mb-1">Follow-up questions:</p>
                            <div className="space-y-1">
                              {message.followUpSuggestions.slice(0, 2).map((suggestion, index) => (
                                <button
                                  key={index}
                                  onClick={() => setInputText(suggestion)}
                                  className="block w-full text-left text-xs bg-accent-50 text-accent-700 px-2 py-1 rounded hover:bg-accent-100 transition-colors"
                                >
                                  💡 {suggestion}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Related topics */}
                        {message.relatedTopics && message.relatedTopics.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-gray-600 mb-1">Related topics:</p>
                            <div className="flex flex-wrap gap-1">
                              {message.relatedTopics.slice(0, 3).map((topic, index) => (
                                <span
                                  key={index}
                                  className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-2">
                      <p className={`text-xs ${
                        message.type === 'user' ? 'text-primary-100' : 'text-gray-500'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                      
                      {message.type === 'assistant' && (
                        <button
                          onClick={() => speak(message.content)}
                          className="ml-2 p-1 rounded hover:bg-gray-200 transition-colors"
                          title="Read aloud"
                        >
                          <Volume2 className="h-3 w-3 text-gray-600" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-lg px-4 py-2">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin text-gray-600" />
                      <span className="text-sm text-gray-600">Thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              {/* Voice Control */}
              <div className="flex items-center space-x-2">
                {speechSupported && (
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={`p-2 rounded-full transition-colors ${
                      isListening 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-accent-500 text-white hover:bg-accent-600'
                    }`}
                    title={isListening ? 'Stop listening' : 'Start voice input'}
                  >
                    {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </button>
                )}

                <button
                  onClick={isSpeaking ? stopSpeaking : () => {}}
                  className={`p-2 rounded-full transition-colors ${
                    isSpeaking 
                      ? 'bg-secondary-500 text-white animate-pulse' 
                      : 'bg-gray-300 text-gray-500'
                  }`}
                  title={isSpeaking ? 'Stop speaking' : 'Text-to-speech'}
                >
                  {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
              </div>

              {/* Text Input */}
              <div className="flex-1 flex items-center space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'hi-IN' ? 'अपना सवाल टाइप करें...' : 'Type your question...'}
                  className="flex-1 input-field"
                  disabled={isLoading}
                />
                
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isLoading}
                  className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Status */}
            {(isListening || isSpeaking) && (
              <div className="mt-3 text-center">
                <p className="text-sm text-gray-600">
                  {isListening && '🎤 Listening... Speak now'}
                  {isSpeaking && '🔊 Speaking...'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

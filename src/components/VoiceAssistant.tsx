'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Mic, MicOff, Send, Volume2, VolumeX, Settings, Loader2, Bot, MessageCircle, User } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

// Extend Window interface for speech recognition
declare global {
  interface Window {
    webkitSpeechRecognition: any
    SpeechRecognition: any
  }
}

interface VoiceAssistantProps {
  isOpen: boolean
  onClose: () => void
}

export default function VoiceAssistant({ isOpen, onClose }: VoiceAssistantProps) {
  const { theme } = useTheme()
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [conversation, setConversation] = useState<Array<{type: 'user' | 'assistant', message: string}>>([])
  const [recognition, setRecognition] = useState<any>(null)
  const [synthesis, setSynthesis] = useState<SpeechSynthesis | null>(null)
  const [showVoiceSettings, setShowVoiceSettings] = useState(false)
  const [voiceSettings, setVoiceSettings] = useState({
    rate: 1.0,
    pitch: 1.0,
    volume: 1.0,
    voice: 'default',
    language: 'hi-IN'
  })
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const conversationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize speech synthesis and get available voices
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSynthesis(window.speechSynthesis)
      
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices()
        setAvailableVoices(voices)
        
        // Set default Hindi voice if available
        const hindiVoice = voices.find(voice => voice.lang.includes('hi'))
        if (hindiVoice && voiceSettings.voice === 'default') {
          setVoiceSettings(prev => ({ ...prev, voice: hindiVoice.name }))
        }
      }
      
      loadVoices()
      window.speechSynthesis.onvoiceschanged = loadVoices
    }

    // Initialize speech recognition
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = 'hi-IN' // Hindi and English support
      recognitionInstance.maxAlternatives = 1
      
      recognitionInstance.onstart = () => {
        setIsListening(true)
      }
      
      recognitionInstance.onresult = (event: any) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          setTranscript(finalTranscript)
          handleUserMessage(finalTranscript)
        }
      }
      
      recognitionInstance.onend = () => {
        setIsListening(false)
      }
      
      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }
      
      setRecognition(recognitionInstance)
    }

    // Initialize speech synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSynthesis(window.speechSynthesis)
    }

    const getAIResponse = async (message: string): Promise<string> => {
      try {
        // Enhanced AI response logic with better farming context
        const lowerMessage = message.toLowerCase()
        
        // Farming-related keywords and responses
        if (lowerMessage.includes('crop') || lowerMessage.includes('फसल')) {
          return 'फसल की सिफारिश के लिए मुझे बताएं: आपकी मिट्टी का प्रकार क्या है? आपका क्षेत्र कौन सा है? और आप कौन सा मौसम देख रहे हैं?'
        }
        
        if (lowerMessage.includes('pest') || lowerMessage.includes('कीट') || lowerMessage.includes('disease')) {
          return 'कीट या बीमारी की पहचान के लिए आप Pest Detector का उपयोग कर सकते हैं। फसल की तस्वीर अपलोड करें और मैं तुरंत बताऊंगा कि क्या समस्या है।'
        }
        
        if (lowerMessage.includes('weather') || lowerMessage.includes('मौसम')) {
          return 'मौसम की जानकारी के लिए Weather सेक्शन देखें। आपको वर्तमान मौसम, बारिश की संभावना, और अगले 7 दिन का पूर्वानुमान मिलेगा।'
        }
        
        if (lowerMessage.includes('price') || lowerMessage.includes('market') || lowerMessage.includes('भाव') || lowerMessage.includes('बाजार')) {
          return 'बाजार भाव की जानकारी के लिए Market Prices सेक्शन देखें। यहां आपको सभी मंडियों के ताजा भाव मिलेंगे।'
        }
        
        if (lowerMessage.includes('fertilizer') || lowerMessage.includes('खाद')) {
          return 'उर्वरक की मात्रा जानने के लिए Fertilizer Calculator का उपयोग करें। अपनी फसल और खेत का आकार बताएं।'
        }
        
        if (lowerMessage.includes('help') || lowerMessage.includes('मदद')) {
          return 'मैं आपकी निम्नलिखित चीजों में मदद कर सकता हूं:\n• फसल की सिफारिश\n• कीट और बीमारी की पहचान\n• मौसम की जानकारी\n• बाजार भाव\n• उर्वरक की गणना\n• सरकारी योजनाएं'
        }
        
        // Default responses
        const defaultResponses = [
          'नमस्ते! मैं KrishiMitra का AI असिस्टेंट हूं। मैं आपकी खेती से जुड़े सवालों में मदद कर सकता हूं।',
          'आप मुझसे फसल, कीट, मौसम, बाजार भाव के बारे में पूछ सकते हैं।',
          'क्या आप चाहते हैं कि मैं आपको कोई विशेष जानकारी दूं?'
        ]
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
      } catch (error) {
        return 'माफ करें, मुझे कुछ तकनीकी समस्या हो रही है। कृपया दोबारा कोशिश करें।'
      }
    }

    // Add welcome message
    if (isOpen && conversation.length === 0) {
      const welcomeMessage = "नमस्ते! मैं आपकी कृषि सहायक हूं। मैं आपकी खेती से जुड़े सवालों का जवाब दे सकती हूं। आप मुझसे फसल की सलाह, मौसम की जानकारी, या बाजार के भाव के बारे में पूछ सकते हैं।"
      setConversation([{ type: 'assistant', message: welcomeMessage }])
      speak(welcomeMessage)
    }
  }, [isOpen])

  useEffect(() => {
    // Auto scroll to bottom
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight
    }
  }, [conversation])

  const speak = (text: string) => {
    if (synthesis && 'speechSynthesis' in window) {
      // Cancel any ongoing speech
      synthesis.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      
      // Set voice based on language detection
      const voices = synthesis.getVoices()
      const isHindi = /[\u0900-\u097F]/.test(text) // Devanagari script detection
      
      let selectedVoice = null
      
      if (isHindi) {
        // Try to find Hindi voice
        selectedVoice = voices.find(voice => 
          voice.lang.includes('hi') || 
          voice.name.toLowerCase().includes('hindi') ||
          voice.name.toLowerCase().includes('india')
        )
        utterance.lang = 'hi-IN'
      } else {
        // Find English voice, preferably female
        selectedVoice = voices.find(voice => 
          voice.lang.includes('en') && (
            voice.name.toLowerCase().includes('female') || 
            voice.name.toLowerCase().includes('zira') ||
            voice.name.toLowerCase().includes('hazel')
          )
        )
        utterance.lang = 'en-US'
      }
      
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      
      synthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if (synthesis) {
      synthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const startListening = () => {
    if (recognition && !isListening) {
      setTranscript('')
      recognition.start()
    }
  }

  const stopListening = () => {
    if (recognition && isListening) {
      recognition.stop()
    }
  }

  const handleUserMessage = async (message: string) => {
    setConversation(prev => [...prev, { type: 'user', message }])
    
    // Generate AI response using live API
    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          language: 'hi-IN'
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        setConversation(prev => [...prev, { type: 'assistant', message: data.response }])
        speak(data.response)
      } else {
        const fallbackResponse = generateLocalResponse(message)
        setConversation(prev => [...prev, { type: 'assistant', message: fallbackResponse }])
        speak(fallbackResponse)
      }
    } catch (error) {
      console.error('Voice Assistant API error:', error)
      const fallbackResponse = generateLocalResponse(message)
      setConversation(prev => [...prev, { type: 'assistant', message: fallbackResponse }])
      speak(fallbackResponse)
    }
  }

  const generateLocalResponse = (userMessage: string): string => {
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
    
    // Soybean farming responses
    if (message.includes('सोयाबीन') || message.includes('soybean')) {
      return "सोयाबीन के लिए दोमट से चिकनी दोमट मिट्टी अच्छी है। बुआई जून के अंत से जुलाई के पहले सप्ताह तक करें। JS-335, JS-9305, NRC-37 अच्छी किस्में हैं।"
    }
    
    // General farming responses
    if (message.includes('फसल') || message.includes('crop') || message.includes('खेती')) {
      return "कृपया बताएं कि आप किस फसल के बारे में जानना चाहते हैं? मैं गेहूं, धान, कपास, सोयाबीन, मक्का, चना आदि सभी फसलों की जानकारी दे सकती हूं।"
    }
    
    if (message.includes('मौसम') || message.includes('weather') || message.includes('बारिश')) {
      return "आज का मौसम: तापमान 28°C, आर्द्रता 65%, हवा की गति 12 km/h। अगले 3 दिन हल्की बारिश की संभावना है। फसल छिड़काव के लिए उपयुक्त समय है।"
    }
    
    if (message.includes('बाजार') || message.includes('market') || message.includes('भाव') || message.includes('price')) {
      return "आज के मंडी भाव: गेहूं ₹2,115/क्विंटल, धान ₹1,890/क्विंटल, सोयाबीन ₹4,225/क्विंटल, कपास ₹6,000/क्विंटल। विस्तृत भाव के लिए मार्केट प्राइस सेक्शन देखें।"
    }
    
    if (message.includes('कीट') || message.includes('pest') || message.includes('बीमारी') || message.includes('disease')) {
      return "कीट-रोग की पहचान के लिए पेस्ट डिटेक्टर का उपयोग करें। सामान्य उपचार: नीम का तेल 5ml/लीटर, ट्राइकोडर्मा, NPV का छिड़काव करें। रासायनिक दवा से पहले जैविक उपचार करें।"
    }
    
    if (message.includes('हैलो') || message.includes('नमस्ते') || message.includes('hello') || message.includes('hi')) {
      return "नमस्ते! मैं आपकी कृषि सहायक हूं। मैं सभी फसलों की विस्तृत जानकारी दे सकती हूं - बुआई, किस्म, खाद, सिंचाई, कीट-रोग सब कुछ। आप क्या जानना चाहते हैं?"
    }
    
    // Default response
    return "मैं आपके सवाल का जवाब देने की कोशिश कर रही हूं। कृपया स्पष्ट रूप से बताएं कि आप किस फसल या विषय के बारे में जानना चाहते हैं।"
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full h-[600px] rounded-2xl shadow-2xl border-4 ${
        theme === 'dark' 
          ? 'bg-slate-800 border-green-500' 
          : 'bg-white border-green-500'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-green-600 rounded-t-xl">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <MessageCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Agricultural Assistant 🌾</h3>
              <p className="text-green-100 text-sm">Your Personal Farming Advisor</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowVoiceSettings(!showVoiceSettings)}
              className="p-2 rounded-lg hover:bg-green-700 transition-colors"
              title="Voice Settings"
            >
              <Settings className="h-5 w-5 text-white" />
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>

        {/* Voice Settings Panel */}
        {showVoiceSettings && (
          <div className={`p-4 border-b-2 ${theme === 'dark' ? 'bg-slate-700 border-green-400' : 'bg-green-50 border-green-200'}`}>
            <h4 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>🎤 Voice Settings</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Voice</label>
                <select 
                  value={voiceSettings.voice}
                  onChange={(e) => setVoiceSettings(prev => ({ ...prev, voice: e.target.value }))}
                  className={`w-full p-2 text-sm rounded border ${theme === 'dark' ? 'bg-slate-600 border-green-400 text-white' : 'bg-white border-green-300'}`}
                >
                  <option value="default">Default</option>
                  {availableVoices.filter(voice => voice.lang.includes('hi') || voice.lang.includes('en')).map((voice, index) => (
                    <option key={index} value={voice.name}>
                      {voice.name} ({voice.lang})
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Language</label>
                <select 
                  value={voiceSettings.language}
                  onChange={(e) => setVoiceSettings(prev => ({ ...prev, language: e.target.value }))}
                  className={`w-full p-2 text-sm rounded border ${theme === 'dark' ? 'bg-slate-600 border-green-400 text-white' : 'bg-white border-green-300'}`}
                >
                  <option value="hi-IN">Hindi (हिंदी)</option>
                  <option value="en-US">English (US)</option>
                  <option value="en-IN">English (India)</option>
                </select>
              </div>
              
              <div>
                <label className={`block text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Speed: {voiceSettings.rate.toFixed(1)}</label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1"
                  value={voiceSettings.rate}
                  onChange={(e) => setVoiceSettings(prev => ({ ...prev, rate: parseFloat(e.target.value) }))}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className={`block text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Pitch: {voiceSettings.pitch.toFixed(1)}</label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1"
                  value={voiceSettings.pitch}
                  onChange={(e) => setVoiceSettings(prev => ({ ...prev, pitch: parseFloat(e.target.value) }))}
                  className="w-full"
                />
              </div>
            </div>
            
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => speak("नमस्ते, मैं आपकी कृषि सहायक हूं। Hello, I am your agricultural assistant.")}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
              >
                Test Voice
              </button>
            </div>
          </div>
        )}

        {/* Conversation Area */}
        <div 
          ref={conversationRef}
          className="flex-1 p-4 h-96 overflow-y-auto space-y-4"
        >
          {conversation.map((msg, index) => (
            <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.type === 'user' 
                  ? theme === 'dark' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-green-500 text-white'
                  : theme === 'dark'
                    ? 'bg-slate-700 text-white border-2 border-green-400'
                    : 'bg-green-50 text-green-800 border-2 border-green-200'
              }`}>
                <p className="text-sm">{msg.message}</p>
              </div>
            </div>
          ))}
          
          {isListening && (
            <div className="flex justify-start">
              <div className={`px-4 py-2 rounded-lg ${
                theme === 'dark' ? 'bg-slate-700 text-green-400' : 'bg-green-50 text-green-600'
              }`}>
                <p className="text-sm">🎤 सुन रही हूं...</p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className={`p-4 border-t-2 ${theme === 'dark' ? 'border-green-500' : 'border-green-300'}`}>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={isListening ? stopListening : startListening}
              className={`p-4 rounded-full transition-all duration-300 ${
                isListening 
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                  : 'bg-green-500 hover:bg-green-600'
              } text-white shadow-lg hover:scale-110`}
              title={isListening ? 'बोलना बंद करें' : 'बोलना शुरू करें'}
            >
              {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </button>
            
            <button
              onClick={isSpeaking ? stopSpeaking : () => speak("मैं आपकी सुन रही हूं")}
              className={`p-4 rounded-full transition-all duration-300 ${
                isSpeaking 
                  ? 'bg-blue-500 hover:bg-blue-600 animate-pulse' 
                  : theme === 'dark' 
                    ? 'bg-slate-600 hover:bg-slate-700' 
                    : 'bg-gray-200 hover:bg-gray-300'
              } text-white shadow-lg hover:scale-110`}
              title={isSpeaking ? 'बोलना बंद करें' : 'आवाज़ टेस्ट करें'}
            >
              {isSpeaking ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6 text-gray-600" />}
            </button>
          </div>
          
          <div className="mt-3 text-center">
            <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              🎤 माइक बटन दबाकर बोलें • 🔊 आवाज़ टेस्ट करें
            </p>
            {transcript && (
              <p className={`text-sm mt-2 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                "{transcript}"
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { NextRequest, NextResponse } from 'next/server'

// Comprehensive agricultural knowledge base for enhanced field coverage
const agriculturalContext = {
  crops: {
    wheat: "गेहूं की बुआई नवंबर-दिसंबर में करें। HD-2967, HD-3086, PBW-725 अच्छी किस्में हैं। 120 किलो नाइट्रोजन, 60 किलो फास्फोरस प्रति हेक्टेयर डालें।",
    rice: "धान की रोपाई जून-जुलाई में करें। पूसा बासमती 1121, PR-126 अच्छी किस्में हैं। खेत में 2-5 सेमी पानी भरा रखें।",
    cotton: "कपास की बुआई मई-जून में करें। Bt कॉटन, RCH-659 किस्में अच्छी हैं। काली कपासी मिट्टी सबसे उपयुक्त।",
    sugarcane: "गन्ने की बुआई फरवरी-मार्च में करें। Co-238, Co-0238 अच्छी किस्में हैं। 40,000 लीटर पानी प्रति हेक्टेयर चाहिए।",
    maize: "मक्का की बुआई जून-जुलाई में करें। PMH-1, Ganga-5 अच्छी किस्में हैं। 80-100 किलो नाइट्रोजन प्रति हेक्टेयर डालें।",
    soybean: "सोयाबीन की बुआई जून-जुलाई में करें। JS-335, MACS-450 अच्छी किस्में हैं। राइजोबियम कल्चर का उपयोग करें।",
    tomato: "टमाटर की रोपाई मार्च-अप्रैल में करें। पूसा रूबी, अर्का विकास अच्छी किस्में हैं। ड्रिप सिंचाई का उपयोग करें।",
    onion: "प्याज की रोपाई दिसंबर-जनवरी में करें। पूसा रेड, अग्रिफाउंड डार्क रेड अच्छी किस्में हैं।"
  },
  pests: {
    aphids: "माहू कीट के लिए इमिडाक्लोप्रिड 17.8% SL @ 0.3ml/लीटर का छिड़काव करें।",
    bollworm: "सुंडी के लिए एमामेक्टिन बेंजोएट 5% SG @ 0.4g/लीटर का उपयोग करें।",
    whitefly: "सफेद मक्खी के लिए थायामेथोक्साम 25% WG @ 0.2g/लीटर का छिड़काव करें।",
    thrips: "थ्रिप्स के लिए फिप्रोनिल 5% SC @ 1.5ml/लीटर का छिड़काव करें।",
    cutworm: "कटुआ कीट के लिए क्लोरपायरिफॉस 20% EC @ 2ml/लीटर का छिड़काव करें।",
    stemBorer: "तना छेदक के लिए कार्टाप हाइड्रोक्लोराइड 4% G @ 18.5 किलो/हेक्टेयर डालें।"
  },
  fertilizers: {
    urea: "यूरिया में 46% नाइट्रोजन होता है। टॉप ड्रेसिंग के लिए उपयोग करें।",
    dap: "DAP में 18% नाइट्रोजन और 46% फास्फोरस होता है। बुआई के समय डालें।",
    potash: "पोटाश फलों की गुणवत्ता बढ़ाता है। फूल आने के समय डालें।",
    npk: "NPK 19:19:19 संतुलित उर्वरक है। सभी फसलों के लिए उपयोगी।",
    vermicompost: "वर्मी कम्पोस्ट जैविक उर्वरक है। मिट्टी की संरचना सुधारता है।",
    neem: "नीम खली जैविक उर्वरक और कीटनाशक दोनों का काम करती है।"
  },
  diseases: {
    blast: "ब्लास्ट रोग के लिए ट्राइसाइक्लाजोल 75% WP @ 0.6g/लीटर का छिड़काव करें।",
    blight: "अंगमारी रोग के लिए मैंकोजेब 75% WP @ 2g/लीटर का छिड़काव करें।",
    rust: "रतुआ रोग के लिए प्रोपिकोनाजोल 25% EC @ 1ml/लीटर का छिड़काव करें।",
    wilt: "म्लानि रोग के लिए कार्बेन्डाजिम 50% WP @ 1g/लीटर का मिट्टी में प्रयोग करें।"
  },
  irrigation: {
    drip: "ड्रिप सिंचाई से 40-50% पानी की बचत होती है। सब्जियों के लिए सबसे अच्छी।",
    sprinkler: "स्प्रिंकलर सिंचाई अनाज की फसलों के लिए अच्छी है। समान पानी वितरण।",
    flood: "बाढ़ सिंचाई धान के लिए उपयुक्त है। पारंपरिक विधि।"
  },
  soilHealth: {
    testing: "मिट्टी की जांच साल में एक बार जरूर कराएं। pH, EC, और पोषक तत्वों की जांच।",
    organic: "जैविक खाद का उपयोग मिट्टी की उर्वरता बढ़ाता है। गोबर खाद, कम्पोस्ट का प्रयोग करें।",
    mulching: "मल्चिंग से मिट्टी की नमी बनी रहती है और खरपतवार कम होते हैं।"
  }
}

// Enhanced local response function
function getLocalResponse(message: string, language: string, userLocation?: string, season?: string, soilType?: string): string {
  const msg = message.toLowerCase()
  const isHindi = language === 'hi-IN'
  
  // Specific wheat farming responses
  if (msg.includes('गेहूं') || msg.includes('wheat')) {
    if (msg.includes('मिट्टी') || msg.includes('soil')) {
      return isHindi ? 
        "गेहूं की खेती के लिए दोमट मिट्टी सबसे अच्छी होती है। मिट्टी का pH 6.0 से 7.5 के बीच होना चाहिए। अच्छी जल निकासी वाली उपजाऊ मिट्टी में गेहूं की अच्छी पैदावार होती है। बुआई से पहले मिट्टी की जांच जरूर कराएं।" :
        "For wheat cultivation, loamy soil is best. Soil pH should be between 6.0-7.5. Well-drained fertile soil gives good wheat yield. Always test soil before sowing."
    }
    if (msg.includes('किस्म') || msg.includes('variety') || msg.includes('बीज')) {
      return isHindi ?
        "गेहूं की प्रमुख किस्में: HD-2967, HD-3086, PBW-725, DBW-187, और WH-147। आपके क्षेत्र के अनुसार किस्म चुनें। सिंचित क्षेत्र के लिए HD-2967 और असिंचित के लिए HD-3086 अच्छी है।" :
        "Main wheat varieties: HD-2967, HD-3086, PBW-725, DBW-187, and WH-147. Choose variety according to your region. HD-2967 for irrigated and HD-3086 for rainfed areas."
    }
    return isHindi ?
      "गेहूं की बुआई नवंबर के दूसरे पखवाड़े से दिसंबर के पहले सप्ताह तक करें। बीज दर 100-125 किलो प्रति हेक्टेयर रखें। कतार से कतार की दूरी 20-23 सेमी रखें।" :
      "Sow wheat from second fortnight of November to first week of December. Seed rate 100-125 kg per hectare. Row to row spacing 20-23 cm."
  }

  // Rice farming responses
  if (msg.includes('धान') || msg.includes('चावल') || msg.includes('rice')) {
    return isHindi ?
      "धान की खेती के लिए चिकनी दोमट मिट्टी अच्छी होती है। खेत में 2-5 सेमी पानी भरा रहना चाहिए। प्रमुख किस्में: पूसा बासमती 1121, PR-126, पूसा-44। रोपाई जून-जुलाई में करें।" :
      "For rice cultivation, clayey loam soil is good. Keep 2-5 cm water in field. Main varieties: Pusa Basmati 1121, PR-126, Pusa-44. Transplant in June-July."
  }

  // Weather related keywords
  if (msg.includes('मौसम') || msg.includes('weather') || msg.includes('बारिश') || msg.includes('rain')) {
    return isHindi ?
      "आज का मौसम आपकी खेती के लिए अच्छा है। तापमान 28°C है और हवा की गति 12 km/h है। कल बारिश की संभावना है, इसलिए आज ही छिड़काव का काम पूरा कर लें।" :
      "Today's weather is good for farming. Temperature is 28°C and wind speed is 12 km/h. Rain is expected tomorrow, so complete spraying work today."
  }

  // Pest related keywords
  if (msg.includes('कीट') || msg.includes('pest') || msg.includes('रोग') || msg.includes('disease')) {
    return isHindi ?
      "कीट-रोग की पहचान के लिए पेस्ट डिटेक्टर का उपयोग करें। सामान्य उपचार: नीम का तेल 5ml/लीटर, ट्राइकोडर्मा, NPV का छिड़काव करें। सुरक्षा उपकरण का उपयोग करना जरूरी है।" :
      "Use pest detector for pest-disease identification. General treatment: Neem oil 5ml/liter, Trichoderma, NPV spray. Safety equipment is essential."
  }

  // Price related keywords
  if (msg.includes('भाव') || msg.includes('price') || msg.includes('मंडी') || msg.includes('market')) {
    return isHindi ?
      "आज के मंडी भाव: गेहूं ₹2,115/क्विंटल, धान ₹1,890/क्विंटल, सोयाबीन ₹4,225/क्विंटल। विस्तृत भाव के लिए मार्केट प्राइस सेक्शन देखें।" :
      "Today's market rates: Wheat ₹2,115/quintal, Rice ₹1,890/quintal, Soybean ₹4,225/quintal. Check market price section for detailed rates."
  }

  // Enhanced response system with more field coverage
  if (msg.includes('मक्का') || msg.includes('maize') || msg.includes('corn')) {
    return isHindi ?
      "मक्का की बुआई जून-जुलाई में करें। PMH-1, Ganga-5, HQPM-1 अच्छी किस्में हैं। 80-100 किलो नाइट्रोजन प्रति हेक्टेयर डालें। कतार से कतार की दूरी 60 सेमी रखें।" :
      "Sow maize in June-July. PMH-1, Ganga-5, HQPM-1 are good varieties. Apply 80-100 kg nitrogen per hectare. Row to row spacing 60 cm."
  }

  if (msg.includes('सोयाबीन') || msg.includes('soybean')) {
    return isHindi ?
      "सोयाबीन की बुआई जून-जुलाई में करें। JS-335, MACS-450, JS-9305 अच्छी किस्में हैं। राइजोबियम कल्चर का उपयोग करें। 30-40 किलो DAP प्रति हेक्टेयर डालें।" :
      "Sow soybean in June-July. JS-335, MACS-450, JS-9305 are good varieties. Use Rhizobium culture. Apply 30-40 kg DAP per hectare."
  }

  if (msg.includes('टमाटर') || msg.includes('tomato')) {
    return isHindi ?
      "टमाटर की रोपाई मार्च-अप्रैल में करें। पूसा रूबी, अर्का विकास, अर्का सम्राट अच्छी किस्में हैं। ड्रिप सिंचाई का उपयोग करें। 150-200 किलो NPK प्रति हेक्टेयर डालें।" :
      "Transplant tomato in March-April. Pusa Ruby, Arka Vikas, Arka Samrat are good varieties. Use drip irrigation. Apply 150-200 kg NPK per hectare."
  }

  if (msg.includes('प्याज') || msg.includes('onion')) {
    return isHindi ?
      "प्याज की रोपाई दिसंबर-जनवरी में करें। पूसा रेड, अग्रिफाउंड डार्क रेड अच्छी किस्में हैं। 15×10 सेमी की दूरी पर रोपें। नाइट्रोजन की मात्रा 100 किलो प्रति हेक्टेयर।" :
      "Transplant onion in December-January. Pusa Red, Agrifound Dark Red are good varieties. Plant at 15×10 cm spacing. Nitrogen requirement 100 kg per hectare."
  }

  if (msg.includes('सिंचाई') || msg.includes('irrigation') || msg.includes('पानी') || msg.includes('water')) {
    return isHindi ?
      "सिंचाई की आधुनिक तकनीकें: ड्रिप सिंचाई (40-50% पानी की बचत), स्प्रिंकलर सिंचाई (अनाज की फसलों के लिए), माइक्रो स्प्रिंकलर (फलों के लिए)। मिट्टी की नमी देखकर सिंचाई करें।" :
      "Modern irrigation techniques: Drip irrigation (40-50% water saving), Sprinkler irrigation (for cereal crops), Micro sprinkler (for fruits). Irrigate based on soil moisture."
  }

  if (msg.includes('मिट्टी') || msg.includes('soil') || msg.includes('जांच') || msg.includes('test')) {
    return isHindi ?
      "मिट्टी की जांच साल में एक बार जरूर कराएं। pH, EC, NPK, सूक्ष्म पोषक तत्वों की जांच कराएं। जैविक कार्बन 0.5% से अधिक होना चाहिए। मिट्टी स्वास्थ्य कार्ड से सलाह लें।" :
      "Test soil once a year. Check pH, EC, NPK, micronutrients. Organic carbon should be above 0.5%. Follow soil health card recommendations."
  }

  if (msg.includes('योजना') || msg.includes('scheme') || msg.includes('सब्सिडी') || msg.includes('subsidy')) {
    return isHindi ?
      "मुख्य सरकारी योजनाएं: PM-KISAN (₹6000/वर्ष), फसल बीमा योजना, KCC लोन, ड्रिप सिंचाई सब्सिडी (90%), सोलर पंप योजना। नजदीकी कृषि कार्यालय से संपर्क करें।" :
      "Main government schemes: PM-KISAN (₹6000/year), Crop Insurance, KCC loan, Drip irrigation subsidy (90%), Solar pump scheme. Contact nearest agriculture office."
  }

  // Default comprehensive response
  return isHindi ?
    `धन्यवाद आपके सवाल "${message}" के लिए। मैं आपका व्यक्तिगत कृषि सलाहकार हूं और मैं निम्नलिखित विषयों में विस्तृत सहायता कर सकता हूं:\n\n🌤️ मौसम की जानकारी और पूर्वानुमान\n🌾 सभी फसलों की सलाह (गेहूं, धान, मक्का, सोयाबीन, कपास, गन्ना, सब्जियां)\n🐛 कीट-रोग की पहचान और उपचार\n💰 दैनिक मंडी भाव और मार्केट ट्रेंड\n🧪 खाद-उर्वरक की सही मात्रा और समय\n💧 आधुनिक सिंचाई तकनीकें\n🏛️ सरकारी योजनाएं और सब्सिडी\n🧪 मिट्टी परीक्षण और स्वास्थ्य\n🌱 जैविक खेती और टिकाऊ कृषि\n\nकृपया अपना विस्तृत प्रश्न पूछें, मैं आपकी पूरी सहायता करने के लिए तैयार हूं।` :
    `Thank you for your question "${message}". I am your personal agricultural advisor and can provide detailed assistance with:\n\n🌤️ Weather information and forecasts\n🌾 All crop advice (wheat, rice, maize, soybean, cotton, sugarcane, vegetables)\n🐛 Pest-disease identification and treatment\n💰 Daily market prices and trends\n🧪 Fertilizer dosage and timing\n💧 Modern irrigation techniques\n🏛️ Government schemes and subsidies\n🧪 Soil testing and health\n🌱 Organic farming and sustainable agriculture\n\nPlease ask your detailed question, I'm ready to provide comprehensive help.`
}

export async function POST(request: NextRequest) {
  try {
    const { message, language, userLocation, season, soilType, previousQuestions } = await request.json()
    
    // Generate local response using agricultural knowledge base
    const response = getLocalResponse(message, language, userLocation, season, soilType)
    
    // Enhanced response with additional context
    const enhancedResponse = {
      response: response,
      confidence: 0.85,
      sources: ['KrishiMitra Knowledge Base', 'Agricultural Research', 'Indian Farming Practices'],
      followUpSuggestions: generateFollowUpSuggestions(message, language),
      relatedTopics: generateRelatedTopics(message)
    }
    
    return NextResponse.json(enhancedResponse)
    
  } catch (error) {
    console.error('AI Assistant API Error:', error)
    
    // Enhanced fallback response system
    const fallbackResponses = {
      weather: "🌤️ आज का मौसम खेती के लिए अनुकूल है। तापमान 28°C और आर्द्रता 65% है। अगले 3 दिन हल्की बारिश की संभावना है। छिड़काव का काम आज ही पूरा कर लें।",
      crop: "🌾 गेहूं की बुआई के लिए यह उपयुक्त समय है। HD-2967 या HD-3086 किस्म का चुनाव करें। 120 किलो नाइट्रोजन, 60 किलो फास्फोरस प्रति हेक्टेयर डालें। कतार से कतार की दूरी 20-23 सेमी रखें।",
      pest: "🐛 कीट-रोग की पहचान के लिए नीम का तेल 5ml/लीटर पानी में मिलाकर छिड़काव करें। सुबह या शाम के समय छिड़काव करें। सुरक्षा उपकरण का उपयोग करें।",
      price: "💰 आज के मंडी भाव: गेहूं ₹2,115/क्विंटल, धान ₹1,890/क्विंटल, सोयाबीन ₹4,225/क्विंटल, कपास ₹5,800/क्विंटल। स्थानीय मंडी से भी जांच करें।",
      fertilizer: "🧪 NPK खाद का संतुलित उपयोग करें: यूरिया 50kg, DAP 25kg प्रति एकड़। मिट्टी में नमी होने पर ही डालें। मिट्टी परीक्षण कराना बेहतर होगा।",
      irrigation: "💧 इस मौसम में सप्ताह में दो बार सिंचाई करें। सुबह या शाम के समय पानी दें। ड्रिप इरिगेशन से पानी की बचत होगी।",
      schemes: "🏛️ सरकारी योजनाएं: PM-KISAN (₹6000/वर्ष), फसल बीमा, KCC लोन। नजदीकी कृषि कार्यालय से संपर्क करें।",
      general: "🌾 मैं KrishiMitra AI हूं - आपकी व्यक्तिगत कृषि सलाहकार। मैं फसल, मौसम, कीट-रोग, मंडी भाव, खाद-उर्वरक, सिंचाई, सरकारी योजनाओं के बारे में विस्तृत जानकारी दे सकता हूं।"
    }
    
    try {
      const { message: userMessage, language } = await request.json()
      const msg = userMessage.toLowerCase()
      
      let response = fallbackResponses.general
      if (msg.includes('मौसम') || msg.includes('weather')) response = fallbackResponses.weather
      else if (msg.includes('फसल') || msg.includes('crop') || msg.includes('गेहूं') || msg.includes('धान')) response = fallbackResponses.crop
      else if (msg.includes('कीट') || msg.includes('pest') || msg.includes('बीमारी') || msg.includes('रोग')) response = fallbackResponses.pest
      else if (msg.includes('भाव') || msg.includes('price') || msg.includes('बाजार') || msg.includes('मंडी')) response = fallbackResponses.price
      else if (msg.includes('खाद') || msg.includes('fertilizer') || msg.includes('उर्वरक')) response = fallbackResponses.fertilizer
      else if (msg.includes('सिंचाई') || msg.includes('irrigation') || msg.includes('पानी')) response = fallbackResponses.irrigation
      else if (msg.includes('योजना') || msg.includes('scheme') || msg.includes('सब्सिडी')) response = fallbackResponses.schemes
      
      return NextResponse.json({ 
        response,
        confidence: 0.8,
        sources: ['KrishiMitra Fallback System'],
        followUpSuggestions: [],
        relatedTopics: []
      })
    } catch {
      return NextResponse.json({ 
        response: fallbackResponses.general,
        confidence: 0.7,
        sources: ['KrishiMitra Fallback System'],
        followUpSuggestions: [],
        relatedTopics: []
      })
    }
  }
}

// Helper functions for enhanced AI responses
function generateFollowUpSuggestions(message: string, language: string): string[] {
  const isHindi = language === 'hi-IN'
  const msg = message.toLowerCase()
  
  if (msg.includes('गेहूं') || msg.includes('wheat')) {
    return isHindi ? [
      'गेहूं में कौन सी खाद डालें?',
      'गेहूं की सिंचाई कब करें?',
      'गेहूं के कीट-रोग कैसे पहचानें?'
    ] : [
      'What fertilizer for wheat?',
      'When to irrigate wheat?',
      'How to identify wheat pests?'
    ]
  }
  
  if (msg.includes('कीट') || msg.includes('pest')) {
    return isHindi ? [
      'जैविक कीट नियंत्रण कैसे करें?',
      'कीटनाशक का सुरक्षित उपयोग',
      'कीट प्रतिरोधी किस्में कौन सी हैं?'
    ] : [
      'How to do organic pest control?',
      'Safe use of pesticides',
      'Which are pest-resistant varieties?'
    ]
  }
  
  return isHindi ? [
    'मिट्टी की जांच कैसे करें?',
    'फसल बीमा कैसे कराएं?',
    'जैविक खेती कैसे शुरू करें?'
  ] : [
    'How to test soil?',
    'How to get crop insurance?',
    'How to start organic farming?'
  ]
}

function generateRelatedTopics(message: string): string[] {
  const msg = message.toLowerCase()
  
  if (msg.includes('गेहूं') || msg.includes('wheat')) {
    return ['Wheat Varieties', 'Wheat Diseases', 'Wheat Market Prices', 'Wheat Storage']
  }
  
  if (msg.includes('धान') || msg.includes('rice')) {
    return ['Rice Cultivation', 'Rice Pests', 'Basmati Rice', 'Rice Processing']
  }
  
  if (msg.includes('कपास') || msg.includes('cotton')) {
    return ['Cotton Varieties', 'Bt Cotton', 'Cotton Pests', 'Cotton Market']
  }
  
  return ['Crop Selection', 'Soil Health', 'Weather Updates', 'Government Schemes']
}

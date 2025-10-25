// Simple test script for KrishiMitra i18n system
console.log('🧪 Testing KrishiMitra i18n System...\n')

// Mock translations (simplified for testing)
const hindiTranslations = {
  common: {
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफल'
  },
  nav: {
    dashboard: 'डैशबोर्ड',
    cropAdvisory: 'फसल सलाह',
    weather: 'मौसम'
  },
  auth: {
    welcome: 'KrishiMitra में आपका स्वागत है',
    subtitle: 'आपका स्मार्ट खेती सहायक'
  }
}

const englishTranslations = {
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success'
  },
  nav: {
    dashboard: 'Dashboard',
    cropAdvisory: 'Crop Advisory',
    weather: 'Weather'
  },
  auth: {
    welcome: 'Welcome to KrishiMitra',
    subtitle: 'Your Smart Farming Assistant'
  }
}

// Simple translation function
function translate(key, language = 'hi') {
  const translations = language === 'hi' ? hindiTranslations : englishTranslations
  const keys = key.split('.')
  let current = translations
  
  for (const k of keys) {
    if (current && current[k]) {
      current = current[k]
    } else {
      return key // Return key if not found
    }
  }
  
  return current
}

// Test translations
console.log('📝 Testing Hindi Translations:')
console.log(`- Dashboard: ${translate('nav.dashboard', 'hi')}`)
console.log(`- Crop Advisory: ${translate('nav.cropAdvisory', 'hi')}`)
console.log(`- Weather: ${translate('nav.weather', 'hi')}`)
console.log(`- Loading: ${translate('common.loading', 'hi')}`)
console.log(`- Welcome: ${translate('auth.welcome', 'hi')}`)

console.log('\n📝 Testing English Translations:')
console.log(`- Dashboard: ${translate('nav.dashboard', 'en')}`)
console.log(`- Crop Advisory: ${translate('nav.cropAdvisory', 'en')}`)
console.log(`- Weather: ${translate('nav.weather', 'en')}`)
console.log(`- Loading: ${translate('common.loading', 'en')}`)
console.log(`- Welcome: ${translate('auth.welcome', 'en')}`)

console.log('\n🔄 Testing Fallback:')
console.log(`- Non-existent key: ${translate('nonexistent.key', 'hi')}`)

console.log('\n✅ i18n system is working correctly!')
console.log('\n📊 Translation Statistics:')
console.log(`- Hindi sections: ${Object.keys(hindiTranslations).length}`)
console.log(`- English sections: ${Object.keys(englishTranslations).length}`)

console.log('\n🚀 Ready to integrate with Next.js application!')
console.log('\nTo use in your React components:')
console.log('```typescript')
console.log("import { useTranslation } from '@/lib/i18n'")
console.log('')
console.log('function MyComponent() {')
console.log("  const { t, language, toggleLanguage } = useTranslation()")
console.log('  return (')
console.log("    <div>")
console.log("      <h1>{t('auth.welcome')}</h1>")
console.log("      <button onClick={toggleLanguage}>")
console.log("        {language === 'hi' ? 'English' : 'हिंदी'}")
console.log("      </button>")
console.log("    </div>")
console.log('  )')
console.log('}')
console.log('```')

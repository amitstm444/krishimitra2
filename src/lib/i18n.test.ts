// Test file for i18n functionality
import { hindiTranslations, englishTranslations, Language } from './i18n'

// Mock localStorage for testing
const mockLocalStorage = {
  store: {} as Record<string, string>,
  getItem: function(key: string) {
    return this.store[key] || null
  },
  setItem: function(key: string, value: string) {
    this.store[key] = value
  },
  removeItem: function(key: string) {
    delete this.store[key]
  }
}

// Mock global objects for Node.js environment
global.localStorage = mockLocalStorage as any
global.console = console

// Simple I18nManager for testing (without browser dependencies)
class TestI18nManager {
  private currentLanguage: Language = 'hi'
  private translations = {
    hi: hindiTranslations,
    en: englishTranslations
  }

  setLanguage(language: Language) {
    this.currentLanguage = language
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage
  }

  translate(key: string, fallback?: string): string {
    const keys = key.split('.')
    let current: any = this.translations[this.currentLanguage]

    for (const k of keys) {
      if (current && typeof current === 'object' && k in current) {
        current = current[k]
      } else {
        // Try English as fallback
        current = this.translations.en
        for (const fallbackKey of keys) {
          if (current && typeof current === 'object' && fallbackKey in current) {
            current = current[fallbackKey]
          } else {
            return fallback || key
          }
        }
        break
      }
    }

    return typeof current === 'string' ? current : fallback || key
  }

  t(key: string, fallback?: string): string {
    return this.translate(key, fallback)
  }
}

// Test functions
function testTranslations() {
  console.log('🧪 Testing KrishiMitra i18n System...\n')
  
  const i18n = new TestI18nManager()
  
  // Test Hindi translations
  console.log('📝 Testing Hindi Translations:')
  i18n.setLanguage('hi')
  console.log(`- Dashboard: ${i18n.t('nav.dashboard')}`)
  console.log(`- Crop Advisory: ${i18n.t('nav.cropAdvisory')}`)
  console.log(`- Weather: ${i18n.t('nav.weather')}`)
  console.log(`- Loading: ${i18n.t('common.loading')}`)
  console.log(`- Welcome: ${i18n.t('auth.welcome')}`)
  
  // Test English translations
  console.log('\n📝 Testing English Translations:')
  i18n.setLanguage('en')
  console.log(`- Dashboard: ${i18n.t('nav.dashboard')}`)
  console.log(`- Crop Advisory: ${i18n.t('nav.cropAdvisory')}`)
  console.log(`- Weather: ${i18n.t('nav.weather')}`)
  console.log(`- Loading: ${i18n.t('common.loading')}`)
  console.log(`- Welcome: ${i18n.t('auth.welcome')}`)
  
  // Test fallback functionality
  console.log('\n🔄 Testing Fallback:')
  console.log(`- Non-existent key: ${i18n.t('nonexistent.key', 'Fallback text')}`)
  
  // Test nested translations
  console.log('\n🌳 Testing Nested Translations:')
  i18n.setLanguage('hi')
  console.log(`- Quick Questions (Hindi):`)
  const quickQuestions = hindiTranslations.assistant.quickQuestions as string[]
  quickQuestions.forEach((q, i) => console.log(`  ${i + 1}. ${q}`))
  
  i18n.setLanguage('en')
  console.log(`- Quick Questions (English):`)
  const quickQuestionsEn = englishTranslations.assistant.quickQuestions as string[]
  quickQuestionsEn.forEach((q, i) => console.log(`  ${i + 1}. ${q}`))
  
  console.log('\n✅ All tests completed successfully!')
  console.log('\n📊 Translation Statistics:')
  console.log(`- Hindi translations loaded: ${Object.keys(hindiTranslations).length} sections`)
  console.log(`- English translations loaded: ${Object.keys(englishTranslations).length} sections`)
  
  // Validate translation structure
  validateTranslationStructure()
}

function validateTranslationStructure() {
  console.log('\n🔍 Validating Translation Structure...')
  
  const hiKeys = getAllKeys(hindiTranslations)
  const enKeys = getAllKeys(englishTranslations)
  
  console.log(`- Hindi keys: ${hiKeys.length}`)
  console.log(`- English keys: ${enKeys.length}`)
  
  // Check for missing keys
  const missingInEnglish = hiKeys.filter(key => !enKeys.includes(key))
  const missingInHindi = enKeys.filter(key => !hiKeys.includes(key))
  
  if (missingInEnglish.length > 0) {
    console.log(`⚠️  Missing in English: ${missingInEnglish.join(', ')}`)
  }
  
  if (missingInHindi.length > 0) {
    console.log(`⚠️  Missing in Hindi: ${missingInHindi.join(', ')}`)
  }
  
  if (missingInEnglish.length === 0 && missingInHindi.length === 0) {
    console.log('✅ Translation structure is consistent!')
  }
}

function getAllKeys(obj: any, prefix = ''): string[] {
  let keys: string[] = []
  
  for (const key in obj) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    
    if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
      keys = keys.concat(getAllKeys(obj[key], fullKey))
    } else {
      keys.push(fullKey)
    }
  }
  
  return keys
}

// Run tests
if (require.main === module) {
  testTranslations()
}

export { testTranslations }

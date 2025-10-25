# KrishiMitra - Smart Crop Advisory System
**हर किसान का डिजिटल साथी (Every Farmer's Digital Companion)**

A comprehensive web application that provides farmers with AI-powered crop recommendations, pest detection, weather alerts, and market insights.

## 🌾 Features

### Core Features
- **Simple Login**: Name + Mobile number (no OTP required)
- **Real-time Location**: GPS-based location access like Swiggy/Zomato
- **Crop Advisory**: Rule-based recommendations based on soil type, season, and location
- **Pest Detection**: AI-powered image analysis for pest and disease identification
- **Weather Integration**: Real-time weather data and farming alerts
- **Market Prices**: Live mandi rates from Agmarknet/eNAM
- **Voice Assistant**: Text-to-speech and speech-to-text capabilities
- **Multilingual Support**: Hindi and English interface

### Technical Features
- **Responsive Design**: Works on desktop and mobile devices
- **Offline Support**: Cached rules and recommendations
- **Progressive Web App**: Can be installed on mobile devices
- **Modern UI**: Clean, farmer-friendly interface with accessibility features

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- Modern web browser with camera support
- Internet connection for API integrations

### Installation

1. **Clone and Navigate**
   ```bash
   cd krishimitra-new
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure Environment Variables**
   Edit `.env.local` with your API keys:
   ```env
   # Required API Keys
   GEMINI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_GOOGLE_WEATHER_API_KEY=your_google_weather_api_key_here
   
   # Optional (for advanced features)
   AGMARKNET_API_KEY=your_agmarknet_api_key_here
   
   # Firebase (if using Firestore for data storage)
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

6. **Open Application**
   Navigate to `http://localhost:3000`

## 🔑 API Keys Setup

### Required API Keys

#### 1. Gemini API Key (Google AI)
- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- Create a new API key
- Add to `.env.local` as `GEMINI_API_KEY`

#### 2. Google Weather API Key
- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Enable the Weather API or OpenWeatherMap API
- Create credentials and add to `.env.local` as `NEXT_PUBLIC_GOOGLE_WEATHER_API_KEY`

#### 3. Agmarknet API (Optional)
- Contact Agmarknet for API access
- Add to `.env.local` as `AGMARKNET_API_KEY`

## 📱 Usage Guide

### For Farmers

1. **Login**
   - Enter your name and 10-digit mobile number
   - Allow location access when prompted
   - Click "Start Farming Journey"

2. **Get Crop Recommendations**
   - Navigate to "Crop Advisory"
   - Select your soil type
   - Optionally add pH level and farm size
   - Get personalized crop recommendations

3. **Detect Pests/Diseases**
   - Go to "Pest Detector"
   - Take a photo or upload an image
   - Get AI-powered identification and treatment advice

4. **Check Weather**
   - View real-time weather on dashboard
   - Get farming-specific alerts and recommendations

5. **Market Prices**
   - Check latest mandi rates
   - View price trends and nearby markets

## 🏗️ Project Structure

```
krishimitra-new/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Landing page with login
│   │   ├── dashboard/         # Main dashboard
│   │   ├── crop-advisory/     # Crop recommendation engine
│   │   ├── pest-detector/     # AI pest detection
│   │   ├── weather/           # Weather integration
│   │   ├── market-prices/     # Market data
│   │   ├── assistant/         # Voice assistant
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components
│   ├── lib/                   # Utility functions
│   └── types/                 # TypeScript definitions
├── public/                    # Static assets
├── tailwind.config.js         # Tailwind CSS config
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Design System

### Color Palette
- **Primary Green**: `#0f9d58` - Main actions, crop-related features
- **Accent Amber**: `#f6b335` - Highlights, warnings, pest detection
- **Secondary Blue**: `#2ea8f2` - Weather, information, secondary actions

### Typography
- **Font**: PT Sans (Google Fonts)
- **Sizes**: Responsive typography with Tailwind CSS classes

### Components
- **Cards**: White background with subtle shadows
- **Buttons**: Three variants (primary, secondary, accent)
- **Forms**: Clean inputs with focus states
- **Icons**: Lucide React icon library

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

### Adding New Features

1. **Create Component**
   ```tsx
   // src/components/NewFeature.tsx
   'use client'
   
   export default function NewFeature() {
     return <div>New Feature</div>
   }
   ```

2. **Add Route**
   ```tsx
   // src/app/new-feature/page.tsx
   import NewFeature from '@/components/NewFeature'
   
   export default function NewFeaturePage() {
     return <NewFeature />
   }
   ```

3. **Update Navigation**
   Add to navigation items in `dashboard/page.tsx`

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Add `netlify.toml` configuration
- **Firebase Hosting**: Use Firebase CLI
- **Docker**: Create Dockerfile for containerization

## 📊 Rule Engine

### Crop Recommendation Logic
```javascript
// Example rule structure
{
  "conditions": {
    "soilType": ["clay", "loam"],
    "pH": {"min": 6.0, "max": 7.5},
    "month": ["October", "November"]
  },
  "recommendation": {
    "crop": "Wheat",
    "confidence": 0.9,
    "reasons": ["Ideal soil type", "Perfect season"]
  }
}
```

### Pest Detection
- Uses mock AI analysis (replace with actual ML model)
- Confidence scoring system
- Treatment and prevention recommendations
- Safety guidelines for chemical usage

## 🔒 Security & Privacy

### Data Handling
- User data stored in localStorage (no server storage)
- Location data used only for weather/market APIs
- No personal data transmitted to third parties
- Images processed locally when possible

### API Security
- Environment variables for sensitive keys
- Client-side API key exposure minimized
- Rate limiting considerations for production

## 🚧 Roadmap

### Phase 1 (Current)
- [x] Basic login and navigation
- [x] Crop advisory with rule engine
- [x] Pest detection with image upload
- [ ] Weather API integration
- [ ] Market price fetching

### Phase 2 (Future)
- [ ] Voice assistant with speech recognition
- [ ] Offline mode with service workers
- [ ] Government schemes integration
- [ ] SMS notifications
- [ ] Farmer community features

### Phase 3 (Advanced)
- [ ] Machine learning model training
- [ ] Yield prediction algorithms
- [ ] IoT sensor integration
- [ ] Blockchain for supply chain
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

### For Farmers
- **Phone**: Call local agriculture extension office
- **WhatsApp**: [Add WhatsApp support number]
- **Email**: support@krishimitra.com

### For Developers
- **Issues**: GitHub Issues
- **Documentation**: This README
- **Community**: [Discord/Slack channel]

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Farmers**: For their invaluable feedback and requirements
- **Agricultural Experts**: For domain knowledge and validation
- **Open Source Community**: For the amazing tools and libraries
- **Government Initiatives**: Digital India and farmer welfare programs

---

**Made with ❤️ for Indian Farmers**

*"Technology should serve humanity, especially those who feed us."*

# KrishiMitra - Smart Crop Advisory System 🌾

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Ready-green)](https://web.dev/progressive-web-apps/)

KrishiMitra is a comprehensive Smart Crop Advisory System designed to empower farmers with AI-driven insights, real-time weather data, pest detection, market prices, and government schemes information. Built with modern web technologies and optimized for Indian farmers with Hindi-first multilingual support.

## 🚀 Features

### ✅ Core Features
- **🔐 Simple Authentication**: Name + Mobile number (no OTP required)
- **📍 Real-time Location Services**: GPS-based location access like Swiggy/Zomato
- **🌱 Crop Advisory Engine**: Rule-based recommendations based on soil type and season
- **🐛 Pest & Disease Detection**: AI-powered image analysis for crop health
- **🌤️ Weather Integration**: Real-time weather data and forecasts
- **💰 Market Prices**: Live market rates from Agmarknet/eNAM
- **🎤 Voice Assistant**: Web Speech API with Hindi/English support
- **📋 Government Schemes**: Comprehensive database of agricultural schemes
- **📱 PWA Support**: Installable app with offline capabilities
- **🌐 Multilingual**: Hindi (primary) and English support

### ✅ Technical Features
- **⚡ Offline-First**: Service worker with intelligent caching
- **🎨 Responsive Design**: Optimized for mobile devices and low-end phones
- **🔧 TypeScript**: Full type safety with comprehensive interfaces
- **🎯 Error Handling**: Robust error boundaries and user-friendly error messages
- **📊 Performance Optimized**: Debouncing, throttling, and efficient caching
- **🔒 Secure**: No sensitive data exposure, localStorage-based persistence

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript 5
- **Styling**: Tailwind CSS 3.3, Custom CSS utilities
- **State Management**: React hooks, Context API, Zustand
- **Offline Support**: Service Worker, Cache API, Background Sync
- **Icons**: Lucide React
- **Internationalization**: Custom i18n system with React hooks
- **PWA**: Web App Manifest, Service Worker registration
- **Storage**: localStorage, IndexedDB (via localforage)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser with JavaScript enabled

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd krishimitra-new
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure Environment Variables**
   ```env
   # Optional: Add your API keys for enhanced functionality
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
   NEXT_PUBLIC_GOOGLE_WEATHER_API_KEY=your_weather_api_key
   NEXT_PUBLIC_AGMARKNET_API_KEY=your_agmarknet_api_key
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open in Browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── assistant/         # Voice assistant page
│   ├── crop-advisory/     # Crop recommendations
│   ├── dashboard/         # Main dashboard
│   ├── market-prices/     # Market price listings
│   ├── pest-detector/     # Pest detection tool
│   ├── schemes/           # Government schemes
│   ├── weather/           # Weather information
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ClientLayout.tsx   # Client-side layout wrapper
│   └── ErrorBoundary.tsx  # Error handling component
├── hooks/                 # Custom React hooks
│   └── useOffline.ts      # Offline functionality hook
├── lib/                   # Utility libraries
│   ├── i18n.ts           # Internationalization system
│   ├── offline.ts        # Offline manager
│   └── utils.ts          # Common utilities
├── types/                 # TypeScript type definitions
│   └── index.ts          # Global type definitions
public/
├── icons/                # PWA icons and assets
├── manifest.json         # PWA manifest
└── sw.js                # Service worker
```

## 🎯 Usage Guide

### 1. First Time Setup
1. Open the application in your browser
2. Enter your name and mobile number
3. Allow location access for personalized recommendations
4. Start exploring the features

### 2. Key Features Usage

#### Crop Advisory
- Select your soil type (clayey, sandy, loamy, etc.)
- Get season-appropriate crop recommendations
- View fertilizer and pesticide suggestions
- Check expected yield and water requirements

#### Pest Detection
- Take a photo of affected crop/plant
- Upload existing images from gallery
- Get AI-powered analysis results
- View treatment recommendations and safety notes

#### Weather Information
- View current weather conditions
- Check 7-day weather forecast
- Get farming-specific weather alerts
- Location-based weather data

#### Market Prices
- Search for specific crops
- Filter by location and date
- View price trends and changes
- Real-time market rate updates

#### Voice Assistant
- Ask questions in Hindi or English
- Use voice input for hands-free operation
- Get spoken responses with text-to-speech
- Quick question templates available

### 3. Offline Usage
- App works offline after first visit
- Cached data available without internet
- Background sync when connection restored
- PWA installation for native-like experience

## 🔧 Configuration

### Language Settings
The app defaults to Hindi but supports dynamic language switching:

```typescript
import { useTranslation } from '@/lib/i18n'

function MyComponent() {
  const { t, language, toggleLanguage } = useTranslation()
  
  return (
    <div>
      <h1>{t('nav.dashboard')}</h1>
      <button onClick={toggleLanguage}>
        {language === 'hi' ? 'English' : 'हिंदी'}
      </button>
    </div>
  )
}
```

### Offline Configuration
Customize caching behavior in `src/lib/offline.ts`:

```typescript
// Cache data for 30 minutes
await offlineManager.setCache('weather-data', weatherData, 30)

// API call with offline support
const result = await offlineManager.apiCall('/api/weather', {}, 'weather-cache', 60)
```

### Error Handling
Wrap components with error boundaries:

```typescript
import ErrorBoundary, { withErrorBoundary } from '@/components/ErrorBoundary'

// Using HOC
const SafeComponent = withErrorBoundary(MyComponent)

// Using component wrapper
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>
```

## 🎨 Customization

### Color Palette
The app uses a carefully selected color scheme optimized for farming applications:

```css
:root {
  --primary-500: #0f9d58;    /* Green - Primary actions */
  --secondary-400: #f6b335;   /* Amber - Secondary actions */
  --accent-400: #2ea8f2;      /* Blue - Accent elements */
}
```

### Adding New Languages
1. Add translations to `src/lib/i18n.ts`
2. Update the Language type
3. Add formatting rules for the new locale

### Custom Utilities
The app includes comprehensive utility functions in `src/lib/utils.ts`:

- **Date/Time**: Formatting, relative time, locale-aware
- **Numbers/Currency**: Indian number formatting, currency display
- **Validation**: Form validation, mobile number validation
- **Location**: Distance calculation, coordinate formatting
- **Storage**: localStorage helpers with error handling
- **Performance**: Debouncing, throttling, performance measurement

## 📱 PWA Features

### Installation
- Automatic install prompt on supported devices
- Add to home screen functionality
- Offline-first architecture
- Background sync capabilities

### Service Worker Features
- Static asset caching
- API response caching with TTL
- Background data synchronization
- Update notifications

## 🔍 Debugging

### Error Tracking
Errors are automatically logged to localStorage for debugging:

```javascript
// View stored errors
const errors = JSON.parse(localStorage.getItem('krishimitra_errors') || '[]')
console.log('Application errors:', errors)
```

### Performance Monitoring
Use built-in performance utilities:

```typescript
import { performanceUtils } from '@/lib/utils'

// Measure function performance
performanceUtils.measurePerformance('API Call', () => {
  // Your code here
})
```

### Network Status
Monitor offline/online status:

```typescript
import { useOffline } from '@/hooks/useOffline'

function MyComponent() {
  const { isOnline, networkStatus } = useOffline()
  
  return (
    <div>
      Status: {isOnline ? 'Online' : 'Offline'}
      Connection: {networkStatus.effectiveType}
    </div>
  )
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Setup
Ensure all required environment variables are set in production:

```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
# Add your API keys
```

### Deployment Platforms
The app can be deployed on:
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Google Cloud Platform**
- **Traditional hosting** (after `npm run build`)

## 🤝 Contributing

### Development Guidelines
1. Follow TypeScript best practices
2. Use the established component patterns
3. Add proper error handling
4. Include i18n support for new features
5. Test offline functionality
6. Maintain responsive design

### Code Style
- Use TypeScript for all new code
- Follow the existing component structure
- Add proper JSDoc comments
- Use semantic HTML elements
- Implement proper ARIA attributes

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Common Issues

**Q: App not working offline?**
A: Ensure service worker is registered. Check browser console for errors.

**Q: Location not working?**
A: Enable location permissions in browser settings. Use HTTPS for production.

**Q: Voice assistant not responding?**
A: Check microphone permissions. Ensure browser supports Web Speech API.

**Q: Images not uploading in pest detector?**
A: Verify file size (<10MB) and format (JPEG, PNG, WebP).

### Getting Help
1. Check the browser console for error messages
2. Review the error logs in localStorage
3. Ensure all permissions are granted
4. Try refreshing the page or clearing cache

### Performance Tips
1. Use the app on a stable internet connection for initial setup
2. Allow location and microphone permissions for full functionality
3. Install as PWA for better performance
4. Clear browser cache if experiencing issues

---

**Built with ❤️ for Indian farmers by the KrishiMitra team**

*Empowering agriculture through technology* 🌾

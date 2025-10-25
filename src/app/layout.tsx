import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'KrishiMitra - Smart Crop Advisory System',
  description: 'AI-powered farming assistant for crop advisory, pest detection, weather updates, and market prices',
  manifest: '/manifest.json',
  themeColor: '#0f9d58',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'KrishiMitra'
  },
  icons: {
    icon: [
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/icon-152x152.png', sizes: '152x152', type: 'image/png' }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <head>
        <meta name="application-name" content="KrishiMitra" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="KrishiMitra" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#0f9d58" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        <link rel="apple-touch-icon" href="/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icon-192x192.png" />
        
        <link rel="icon" type="image/png" sizes="32x32" href="/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icon-16x16.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#0f9d58" />
        <link rel="shortcut icon" href="/favicon.ico" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content="https://krishimitra.app" />
        <meta name="twitter:title" content="KrishiMitra - Smart Crop Advisory System" />
        <meta name="twitter:description" content="AI-powered farming assistant for crop advisory, pest detection, weather updates, and market prices" />
        <meta name="twitter:image" content="/icon-192x192.png" />
        
        <meta property="og:type" content="website" />
        <meta property="og:title" content="KrishiMitra - Smart Crop Advisory System" />
        <meta property="og:description" content="AI-powered farming assistant for crop advisory, pest detection, weather updates, and market prices" />
        <meta property="og:site_name" content="KrishiMitra" />
        <meta property="og:url" content="https://krishimitra.app" />
        <meta property="og:image" content="/icon-512x512.png" />
      </head>
      <body className={inter.className}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}

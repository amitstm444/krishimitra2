// KrishiMitra Service Worker for offline functionality
const CACHE_NAME = 'krishimitra-v1'
const STATIC_CACHE = 'krishimitra-static-v1'
const DYNAMIC_CACHE = 'krishimitra-dynamic-v1'

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/dashboard',
  '/crop-advisory',
  '/pest-detector',
  '/weather',
  '/market-prices',
  '/assistant',
  '/schemes',
  '/manifest.json',
  '/_next/static/css/app/globals.css'
]

// API endpoints to cache
const API_CACHE_PATTERNS = [
  /\/api\/weather/,
  /\/api\/market-prices/,
  /\/api\/crop-advisory/,
  /\/api\/schemes/
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...')
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Caching static assets')
        return cache.addAll(STATIC_ASSETS)
      })
      .then(() => {
        return self.skipWaiting()
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...')
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Deleting old cache:', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        return self.clients.claim()
      })
  )
})

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip chrome-extension and other non-http requests
  if (!request.url.startsWith('http')) {
    return
  }

  // Handle different types of requests
  if (isStaticAsset(request)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE))
  } else if (isAPIRequest(request)) {
    event.respondWith(networkFirst(request, DYNAMIC_CACHE))
  } else if (isImageRequest(request)) {
    event.respondWith(cacheFirst(request, DYNAMIC_CACHE))
  } else {
    event.respondWith(staleWhileRevalidate(request, DYNAMIC_CACHE))
  }
})

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('Background sync triggered:', event.tag)
  
  if (event.tag === 'krishimitra-sync') {
    event.waitUntil(syncOfflineData())
  }
})

// Push notifications (for future use)
self.addEventListener('push', (event) => {
  console.log('Push notification received:', event)
  
  const options = {
    body: event.data ? event.data.text() : 'New farming update available!',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/'
    }
  }
  
  event.waitUntil(
    self.registration.showNotification('KrishiMitra', options)
  )
})

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  )
})

// Helper functions
function isStaticAsset(request) {
  return request.url.includes('/_next/static/') ||
         request.url.includes('/static/') ||
         request.url.endsWith('.css') ||
         request.url.endsWith('.js') ||
         request.url.endsWith('.woff2') ||
         request.url.endsWith('.woff') ||
         STATIC_ASSETS.some(asset => request.url.endsWith(asset))
}

function isAPIRequest(request) {
  return request.url.includes('/api/') ||
         API_CACHE_PATTERNS.some(pattern => pattern.test(request.url))
}

function isImageRequest(request) {
  return request.url.includes('/images/') ||
         request.url.endsWith('.jpg') ||
         request.url.endsWith('.jpeg') ||
         request.url.endsWith('.png') ||
         request.url.endsWith('.gif') ||
         request.url.endsWith('.webp') ||
         request.url.endsWith('.svg')
}

// Caching strategies
async function cacheFirst(request, cacheName) {
  try {
    const cache = await caches.open(cacheName)
    const cachedResponse = await cache.match(request)
    
    if (cachedResponse) {
      return cachedResponse
    }
    
    const networkResponse = await fetch(request)
    
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone())
    }
    
    return networkResponse
  } catch (error) {
    console.error('Cache first strategy failed:', error)
    
    // Return offline page for navigation requests
    if (request.destination === 'document') {
      return caches.match('/offline.html') || new Response('Offline')
    }
    
    return new Response('Network error', { status: 408 })
  }
}

async function networkFirst(request, cacheName) {
  try {
    const networkResponse = await fetch(request)
    
    if (networkResponse.ok) {
      const cache = await caches.open(cacheName)
      cache.put(request, networkResponse.clone())
    }
    
    return networkResponse
  } catch (error) {
    console.log('Network failed, trying cache:', error)
    
    const cache = await caches.open(cacheName)
    const cachedResponse = await cache.match(request)
    
    if (cachedResponse) {
      return cachedResponse
    }
    
    return new Response(JSON.stringify({
      error: 'No network connection and no cached data available',
      offline: true
    }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cachedResponse = await cache.match(request)
  
  const networkResponsePromise = fetch(request).then((networkResponse) => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  }).catch(() => null)
  
  return cachedResponse || await networkResponsePromise || new Response('Offline')
}

// Sync offline data when connection is restored
async function syncOfflineData() {
  try {
    console.log('Syncing offline data...')
    
    // Get pending sync data from IndexedDB or localStorage
    const pendingData = await getPendingSyncData()
    
    for (const item of pendingData) {
      try {
        await syncItem(item)
        await removePendingSyncItem(item.id)
      } catch (error) {
        console.error('Failed to sync item:', item, error)
      }
    }
    
    console.log('Offline data sync completed')
  } catch (error) {
    console.error('Offline data sync failed:', error)
  }
}

async function getPendingSyncData() {
  // This would typically read from IndexedDB
  // For now, return empty array
  return []
}

async function syncItem(item) {
  const response = await fetch(item.url, {
    method: item.method || 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...item.headers
    },
    body: JSON.stringify(item.data)
  })
  
  if (!response.ok) {
    throw new Error(`Sync failed: ${response.status}`)
  }
  
  return response.json()
}

async function removePendingSyncItem(itemId) {
  // Remove synced item from storage
  console.log('Removing synced item:', itemId)
}

// Message handling for communication with main thread
self.addEventListener('message', (event) => {
  const { type, payload } = event.data
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting()
      break
      
    case 'GET_CACHE_INFO':
      getCacheInfo().then(info => {
        event.ports[0].postMessage({ type: 'CACHE_INFO', payload: info })
      })
      break
      
    case 'CLEAR_CACHE':
      clearCache(payload.cacheName).then(() => {
        event.ports[0].postMessage({ type: 'CACHE_CLEARED' })
      })
      break
      
    default:
      console.log('Unknown message type:', type)
  }
})

async function getCacheInfo() {
  const cacheNames = await caches.keys()
  const info = {}
  
  for (const cacheName of cacheNames) {
    const cache = await caches.open(cacheName)
    const keys = await cache.keys()
    info[cacheName] = {
      size: keys.length,
      urls: keys.map(request => request.url)
    }
  }
  
  return info
}

async function clearCache(cacheName) {
  if (cacheName) {
    return caches.delete(cacheName)
  } else {
    const cacheNames = await caches.keys()
    return Promise.all(cacheNames.map(name => caches.delete(name)))
  }
}

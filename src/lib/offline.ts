// Offline support utilities for KrishiMitra
export class OfflineManager {
  private static instance: OfflineManager
  private networkStatus: NetworkStatus = { isOnline: navigator?.onLine ?? true }
  private listeners: Set<(status: NetworkStatus) => void> = new Set()
  private syncQueue: Array<{ key: string; data: any; timestamp: number }> = []
  private readonly CACHE_PREFIX = 'krishimitra_cache_'
  private readonly OFFLINE_DATA_KEY = 'krishimitra_offline_data'
  private readonly SYNC_QUEUE_KEY = 'krishimitra_sync_queue'

  private constructor() {
    this.initializeNetworkMonitoring()
    this.loadSyncQueue()
  }

  static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager()
    }
    return OfflineManager.instance
  }

  private initializeNetworkMonitoring(): void {
    if (typeof window === 'undefined') return

    const updateNetworkStatus = () => {
      const newStatus: NetworkStatus = {
        isOnline: navigator.onLine,
        connectionType: (navigator as any).connection?.type,
        effectiveType: (navigator as any).connection?.effectiveType
      }
      
      if (newStatus.isOnline !== this.networkStatus.isOnline) {
        this.networkStatus = newStatus
        this.notifyListeners()
        
        if (newStatus.isOnline) {
          this.processSyncQueue()
        }
      }
    }

    window.addEventListener('online', updateNetworkStatus)
    window.addEventListener('offline', updateNetworkStatus)
    updateNetworkStatus()
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.networkStatus))
  }

  public onNetworkStatusChange(callback: (status: NetworkStatus) => void): () => void {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  public getNetworkStatus(): NetworkStatus {
    return { ...this.networkStatus }
  }

  // Enhanced caching with TTL and compression
  public async setCache<T>(key: string, data: T, ttlMinutes: number = 60): Promise<void> {
    try {
      const cacheEntry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        ttl: ttlMinutes * 60 * 1000
      }
      
      const compressed = JSON.stringify(cacheEntry)
      localStorage.setItem(this.CACHE_PREFIX + key, compressed)
    } catch (error) {
      console.warn('Failed to cache data:', error)
      // Attempt to clear old cache if storage is full
      this.clearExpiredCache()
    }
  }

  public getCache<T>(key: string): T | null {
    try {
      const cached = localStorage.getItem(this.CACHE_PREFIX + key)
      if (!cached) return null

      const cacheEntry: CacheEntry<T> = JSON.parse(cached)
      
      // Check if cache has expired
      if (Date.now() - cacheEntry.timestamp > cacheEntry.ttl) {
        localStorage.removeItem(this.CACHE_PREFIX + key)
        return null
      }

      return cacheEntry.data
    } catch (error) {
      console.warn('Failed to retrieve cached data:', error)
      return null
    }
  }

  public clearCache(key?: string): void {
    try {
      if (key) {
        localStorage.removeItem(this.CACHE_PREFIX + key)
      } else {
        // Clear all cache entries
        Object.keys(localStorage)
          .filter(k => k.startsWith(this.CACHE_PREFIX))
          .forEach(k => localStorage.removeItem(k))
      }
    } catch (error) {
      console.warn('Failed to clear cache:', error)
    }
  }

  private clearExpiredCache(): void {
    try {
      const now = Date.now()
      Object.keys(localStorage)
        .filter(key => key.startsWith(this.CACHE_PREFIX))
        .forEach(key => {
          try {
            const cached = localStorage.getItem(key)
            if (cached) {
              const cacheEntry = JSON.parse(cached)
              if (now - cacheEntry.timestamp > cacheEntry.ttl) {
                localStorage.removeItem(key)
              }
            }
          } catch {
            localStorage.removeItem(key)
          }
        })
    } catch (error) {
      console.warn('Failed to clear expired cache:', error)
    }
  }

  // Enhanced API wrapper with offline support
  public async apiCall<T>(
    url: string, 
    options: RequestInit = {},
    cacheKey?: string,
    cacheTTL: number = 30
  ): Promise<ApiResponse<T>> {
    // Check cache first if offline or cache key provided
    if (cacheKey && (!this.networkStatus.isOnline || options.method === 'GET')) {
      const cached = this.getCache<T>(cacheKey)
      if (cached) {
        return { success: true, data: cached }
      }
    }

    // If offline and no cache, return error
    if (!this.networkStatus.isOnline) {
      return { 
        success: false, 
        error: 'Network unavailable and no cached data found' 
      }
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000) // 10s timeout

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        }
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new NetworkError(`HTTP ${response.status}: ${response.statusText}`, response.status)
      }

      const data: T = await response.json()

      // Cache successful GET requests
      if (cacheKey && options.method !== 'POST') {
        await this.setCache(cacheKey, data, cacheTTL)
      }

      return { success: true, data }
    } catch (error) {
      console.error('API call failed:', error)
      
      // Try to return cached data as fallback
      if (cacheKey) {
        const cached = this.getCache<T>(cacheKey)
        if (cached) {
          return { 
            success: true, 
            data: cached, 
            message: 'Returned cached data due to network error' 
          }
        }
      }

      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      }
    }
  }

  // Sync queue management
  public addToSyncQueue(key: string, data: any): void {
    try {
      this.syncQueue.push({ key, data, timestamp: Date.now() })
      this.saveSyncQueue()
      
      if (this.networkStatus.isOnline) {
        this.processSyncQueue()
      }
    } catch (error) {
      console.warn('Failed to add to sync queue:', error)
    }
  }

  private loadSyncQueue(): void {
    try {
      const saved = localStorage.getItem(this.SYNC_QUEUE_KEY)
      if (saved) {
        this.syncQueue = JSON.parse(saved)
      }
    } catch (error) {
      console.warn('Failed to load sync queue:', error)
      this.syncQueue = []
    }
  }

  private saveSyncQueue(): void {
    try {
      localStorage.setItem(this.SYNC_QUEUE_KEY, JSON.stringify(this.syncQueue))
    } catch (error) {
      console.warn('Failed to save sync queue:', error)
    }
  }

  private async processSyncQueue(): Promise<void> {
    if (!this.networkStatus.isOnline || this.syncQueue.length === 0) return

    const itemsToSync = [...this.syncQueue]
    this.syncQueue = []
    this.saveSyncQueue()

    for (const item of itemsToSync) {
      try {
        // Implement actual sync logic based on your API
        console.log('Syncing item:', item.key)
        // await this.syncItem(item)
      } catch (error) {
        console.warn('Failed to sync item:', item.key, error)
        // Re-add failed items to queue
        this.syncQueue.push(item)
      }
    }

    if (this.syncQueue.length > 0) {
      this.saveSyncQueue()
    }
  }

  // Offline data management
  public async saveOfflineData(data: Partial<OfflineData>): Promise<void> {
    try {
      const existing = this.getOfflineData()
      const updated: OfflineData = {
        ...existing,
        ...data,
        lastSync: new Date().toISOString()
      }
      
      localStorage.setItem(this.OFFLINE_DATA_KEY, JSON.stringify(updated))
    } catch (error) {
      console.warn('Failed to save offline data:', error)
    }
  }

  public getOfflineData(): OfflineData {
    try {
      const saved = localStorage.getItem(this.OFFLINE_DATA_KEY)
      if (saved) {
        return JSON.parse(saved)
      }
    } catch (error) {
      console.warn('Failed to load offline data:', error)
    }
    
    return { lastSync: new Date().toISOString() }
  }

  // Service worker integration
  public async registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js')
        console.log('Service Worker registered:', registration)
        
        // Listen for messages from service worker
        navigator.serviceWorker.addEventListener('message', this.handleServiceWorkerMessage.bind(this))
        
        return registration
      } catch (error) {
        console.error('Service Worker registration failed:', error)
        return null
      }
    }
    return null
  }

  private handleServiceWorkerMessage(event: MessageEvent): void {
    const { type, payload } = event.data
    
    switch (type) {
      case 'CACHE_UPDATE':
        console.log('Cache updated:', payload)
        break
      case 'SYNC_DATA':
        this.processSyncQueue()
        break
      default:
        console.log('Unknown service worker message:', type)
    }
  }

  // Utility methods
  public getCacheSize(): number {
    try {
      let size = 0
      Object.keys(localStorage)
        .filter(key => key.startsWith(this.CACHE_PREFIX))
        .forEach(key => {
          const item = localStorage.getItem(key)
          if (item) size += item.length
        })
      return size
    } catch {
      return 0
    }
  }

  public getCacheInfo(): { keys: string[]; size: number; count: number } {
    try {
      const keys = Object.keys(localStorage)
        .filter(key => key.startsWith(this.CACHE_PREFIX))
        .map(key => key.replace(this.CACHE_PREFIX, ''))
      
      return {
        keys,
        size: this.getCacheSize(),
        count: keys.length
      }
    } catch {
      return { keys: [], size: 0, count: 0 }
    }
  }
}

// Export singleton instance
export const offlineManager = OfflineManager.getInstance()

// Utility functions
export async function withOfflineSupport<T>(
  apiCall: () => Promise<T>,
  cacheKey: string,
  fallbackData?: T
): Promise<T> {
  try {
    if (!offlineManager.getNetworkStatus().isOnline) {
      const cached = offlineManager.getCache<T>(cacheKey)
      if (cached) return cached
      if (fallbackData) return fallbackData
      throw new NetworkError('No network connection and no cached data available')
    }

    const result = await apiCall()
    await offlineManager.setCache(cacheKey, result)
    return result
  } catch (error) {
    const cached = offlineManager.getCache<T>(cacheKey)
    if (cached) return cached
    if (fallbackData) return fallbackData
    throw error
  }
}

export { OfflineManager }
```

Create a new file `useOffline.ts` with the following content:

```typescript
import { useState, useEffect } from 'react';
import { offlineManager } from './offline';

export function useOffline() {
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>(
    offlineManager.getNetworkStatus()
  );

  useEffect(() => {
    const unsubscribe = offlineManager.onNetworkStatusChange(setNetworkStatus);
    return unsubscribe;
  }, []);

  return {
    isOnline: networkStatus.isOnline,
    networkStatus,
    offlineManager,
  };
}

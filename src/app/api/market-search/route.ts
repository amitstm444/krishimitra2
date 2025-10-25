import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { query, location } = await request.json()
    
    // Mock Gemini API integration for market price search
    const searchResults = await searchMarketPrices(query, location)
    
    return NextResponse.json({
      success: true,
      results: searchResults
    })
  } catch (error) {
    console.error('Market search error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to search market prices' },
      { status: 500 }
    )
  }
}

async function searchMarketPrices(query: string, location?: string) {
  // Simulate Gemini API call with comprehensive market data
  const mockResults = [
    {
      crop: query.toLowerCase(),
      market: `${location || 'Delhi'} Mandi`,
      price: Math.floor(Math.random() * 3000) + 1500,
      unit: 'Quintal',
      change: (Math.random() - 0.5) * 10,
      lastUpdated: new Date().toISOString(),
      trend: Math.random() > 0.5 ? 'up' : 'down',
      quality: 'Grade A',
      availability: 'High'
    },
    {
      crop: query.toLowerCase(),
      market: `${location || 'Mumbai'} APMC`,
      price: Math.floor(Math.random() * 3000) + 1500,
      unit: 'Quintal',
      change: (Math.random() - 0.5) * 10,
      lastUpdated: new Date().toISOString(),
      trend: Math.random() > 0.5 ? 'up' : 'down',
      quality: 'Grade B',
      availability: 'Medium'
    },
    {
      crop: query.toLowerCase(),
      market: `${location || 'Bangalore'} Market`,
      price: Math.floor(Math.random() * 3000) + 1500,
      unit: 'Quintal',
      change: (Math.random() - 0.5) * 10,
      lastUpdated: new Date().toISOString(),
      trend: Math.random() > 0.5 ? 'up' : 'down',
      quality: 'Grade A',
      availability: 'Low'
    }
  ]
  
  return mockResults
}

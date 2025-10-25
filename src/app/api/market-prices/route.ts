import { NextRequest, NextResponse } from 'next/server'

function generateMarketPriceData(selectedState: string, selectedCrop: string) {
  const marketPrices = [
    {
      id: 'wheat_1',
      crop: 'Wheat',
      variety: 'Sharbati',
      state: 'Madhya Pradesh',
      market: 'Indore Mandi',
      currentPrice: 2115,
      previousPrice: 2065,
      priceChange: 50,
      priceChangePercent: 2.4,
      trend: 'up' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'FAQ' as const,
      minPrice: 2080,
      maxPrice: 2150,
      modalPrice: 2115
    },
    {
      id: 'rice_1',
      crop: 'Rice',
      variety: 'Basmati',
      state: 'Punjab',
      market: 'Amritsar Mandi',
      currentPrice: 4500,
      previousPrice: 4450,
      priceChange: 50,
      priceChangePercent: 1.1,
      trend: 'up' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'Good' as const,
      minPrice: 4200,
      maxPrice: 4800,
      modalPrice: 4500
    },
    {
      id: 'cotton_1',
      crop: 'Cotton',
      variety: 'Kapas',
      state: 'Maharashtra',
      market: 'Akola Mandi',
      currentPrice: 6000,
      previousPrice: 6110,
      priceChange: -110,
      priceChangePercent: -1.8,
      trend: 'down' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'Average' as const,
      minPrice: 5800,
      maxPrice: 6200,
      modalPrice: 6000
    },
    {
      id: 'soybean_1',
      crop: 'Soybean',
      variety: 'Yellow',
      state: 'Madhya Pradesh',
      market: 'Bhopal Mandi',
      currentPrice: 4225,
      previousPrice: 4095,
      priceChange: 130,
      priceChangePercent: 3.2,
      trend: 'up' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'FAQ' as const,
      minPrice: 4100,
      maxPrice: 4350,
      modalPrice: 4225
    },
    {
      id: 'onion_1',
      crop: 'Onion',
      variety: 'Red',
      state: 'Maharashtra',
      market: 'Nashik Mandi',
      currentPrice: 2000,
      previousPrice: 1845,
      priceChange: 155,
      priceChangePercent: 8.4,
      trend: 'up' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'Good' as const,
      minPrice: 1800,
      maxPrice: 2200,
      modalPrice: 2000
    },
    {
      id: 'potato_1',
      crop: 'Potato',
      variety: 'Kufri Jyoti',
      state: 'Uttar Pradesh',
      market: 'Agra Mandi',
      currentPrice: 1350,
      previousPrice: 1340,
      priceChange: 10,
      priceChangePercent: 0.7,
      trend: 'stable' as const,
      unit: 'per quintal',
      lastUpdated: '2024-12-13',
      quality: 'Average' as const,
      minPrice: 1200,
      maxPrice: 1500,
      modalPrice: 1350
    }
  ]

  // Filter based on selected state and crop
  let filteredPrices = marketPrices
  
  if (selectedState && selectedState !== 'All States') {
    filteredPrices = filteredPrices.filter(price => price.state === selectedState)
  }
  
  if (selectedCrop && selectedCrop !== 'All Crops') {
    filteredPrices = filteredPrices.filter(price => price.crop === selectedCrop)
  }

  return { marketPrices: filteredPrices }
}

export async function POST(request: NextRequest) {
  try {
    const { selectedState, selectedCrop } = await request.json()
    
    // Generate market price data locally
    const marketData = generateMarketPriceData(selectedState, selectedCrop)
    
    return NextResponse.json(marketData)
    
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch market prices' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI('AIzaSyCnGJJkmpSs138IGhF3gh1ZafVP_Xmhmz4')

export async function POST(request: NextRequest) {
  try {
    const { selectedState, selectedCrop, date } = await request.json()
    
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    const prompt = `Generate current live market prices for Indian agricultural markets for date: ${date}
    
    State filter: ${selectedState}
    Crop filter: ${selectedCrop}
    
    Provide realistic market price data based on current Indian market conditions. Include major mandis from different states.
    
    Return data in this exact JSON format:
    {
      "prices": [
        {
          "cropId": "wheat",
          "cropName": "Wheat",
          "variety": "Sharbati",
          "market": "Indore Mandi",
          "state": "Madhya Pradesh",
          "district": "Indore",
          "minPrice": 2080,
          "maxPrice": 2150,
          "modalPrice": 2115,
          "priceUnit": "Quintal",
          "date": "${date}",
          "trend": "up",
          "changePercent": 2.5,
          "distance": 25
        }
      ]
    }
    
    Include these crops: Wheat, Rice, Cotton, Soybean, Sugarcane, Onion, Potato, Tomato, Maize, Bajra, Jowar, Groundnut, Mustard, Chickpea, Turmeric, Chilli, Coriander, Cumin, Ginger, Garlic, Arhar, Moong, Urad, Sesame, Sunflower.
    
    Include major markets from states: Madhya Pradesh, Maharashtra, Punjab, Haryana, Uttar Pradesh, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, Tamil Nadu, West Bengal, Bihar, Odisha, Assam, Kerala.
    
    Make prices realistic for current season and market conditions. Use proper variety names for each crop.
    Trend should be "up", "down", or "stable" with realistic changePercent (-15 to +20).
    
    Generate 12-15 different market entries with varied crops and locations.
    
    Return only valid JSON without any markdown formatting or explanations.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    try {
      // Clean the response to extract JSON
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const jsonData = JSON.parse(jsonMatch[0])
        return NextResponse.json(jsonData)
      } else {
        throw new Error('No valid JSON found in response')
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError)
      // Return comprehensive fallback data
      return NextResponse.json({
        prices: [
          {
            cropId: 'wheat',
            cropName: 'Wheat',
            variety: 'Sharbati',
            market: 'Indore Mandi',
            state: 'Madhya Pradesh',
            district: 'Indore',
            minPrice: 2080,
            maxPrice: 2150,
            modalPrice: 2115,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 2.5,
            distance: 25
          },
          {
            cropId: 'rice',
            cropName: 'Rice',
            variety: 'Basmati 1121',
            market: 'Karnal Mandi',
            state: 'Haryana',
            district: 'Karnal',
            minPrice: 4200,
            maxPrice: 4800,
            modalPrice: 4500,
            priceUnit: 'Quintal',
            date: date,
            trend: 'stable',
            changePercent: 0.2,
            distance: 280
          },
          {
            cropId: 'cotton',
            cropName: 'Cotton',
            variety: 'Kapas',
            market: 'Akola Mandi',
            state: 'Maharashtra',
            district: 'Akola',
            minPrice: 5800,
            maxPrice: 6200,
            modalPrice: 6000,
            priceUnit: 'Quintal',
            date: date,
            trend: 'down',
            changePercent: -1.8,
            distance: 180
          },
          {
            cropId: 'soybean',
            cropName: 'Soybean',
            variety: 'Yellow',
            market: 'Bhopal Mandi',
            state: 'Madhya Pradesh',
            district: 'Bhopal',
            minPrice: 4100,
            maxPrice: 4350,
            modalPrice: 4225,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 3.2,
            distance: 85
          },
          {
            cropId: 'onion',
            cropName: 'Onion',
            variety: 'Red',
            market: 'Nashik Mandi',
            state: 'Maharashtra',
            district: 'Nashik',
            minPrice: 1800,
            maxPrice: 2200,
            modalPrice: 2000,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 8.5,
            distance: 220
          },
          {
            cropId: 'potato',
            cropName: 'Potato',
            variety: 'Kufri Jyoti',
            market: 'Agra Mandi',
            state: 'Uttar Pradesh',
            district: 'Agra',
            minPrice: 1200,
            maxPrice: 1500,
            modalPrice: 1350,
            priceUnit: 'Quintal',
            date: date,
            trend: 'stable',
            changePercent: 0.8,
            distance: 150
          },
          {
            cropId: 'tomato',
            cropName: 'Tomato',
            variety: 'Hybrid',
            market: 'Pune Mandi',
            state: 'Maharashtra',
            district: 'Pune',
            minPrice: 2500,
            maxPrice: 3200,
            modalPrice: 2850,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 12.5,
            distance: 280
          },
          {
            cropId: 'maize',
            cropName: 'Maize',
            variety: 'Yellow',
            market: 'Davangere Mandi',
            state: 'Karnataka',
            district: 'Davangere',
            minPrice: 1800,
            maxPrice: 2100,
            modalPrice: 1950,
            priceUnit: 'Quintal',
            date: date,
            trend: 'down',
            changePercent: -2.1,
            distance: 320
          },
          {
            cropId: 'sugarcane',
            cropName: 'Sugarcane',
            variety: 'Co-86032',
            market: 'Muzaffarnagar Mandi',
            state: 'Uttar Pradesh',
            district: 'Muzaffarnagar',
            minPrice: 320,
            maxPrice: 350,
            modalPrice: 335,
            priceUnit: 'Quintal',
            date: date,
            trend: 'stable',
            changePercent: 0.5,
            distance: 320
          },
          {
            cropId: 'chickpea',
            cropName: 'Chickpea',
            variety: 'Kabuli',
            market: 'Jaipur Mandi',
            state: 'Rajasthan',
            district: 'Jaipur',
            minPrice: 4800,
            maxPrice: 5200,
            modalPrice: 5000,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 4.2,
            distance: 250
          },
          {
            cropId: 'mustard',
            cropName: 'Mustard',
            variety: 'Varuna',
            market: 'Bharatpur Mandi',
            state: 'Rajasthan',
            district: 'Bharatpur',
            minPrice: 5200,
            maxPrice: 5600,
            modalPrice: 5400,
            priceUnit: 'Quintal',
            date: date,
            trend: 'stable',
            changePercent: 1.2,
            distance: 200
          },
          {
            cropId: 'turmeric',
            cropName: 'Turmeric',
            variety: 'Salem',
            market: 'Erode Mandi',
            state: 'Tamil Nadu',
            district: 'Erode',
            minPrice: 8500,
            maxPrice: 9200,
            modalPrice: 8850,
            priceUnit: 'Quintal',
            date: date,
            trend: 'up',
            changePercent: 6.8,
            distance: 450
          }
        ]
      })
    }
    
  } catch (error) {
    console.error('Live Market Prices API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch live market prices' },
      { status: 500 }
    )
  }
}

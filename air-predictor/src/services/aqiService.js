import { fetchAQIFromOpenAQ } from './openAqService';
import { fetchAQIFromAirVisual } from './airVisualService';

// Fallback data for when APIs fail
const fallbackData = {
  'delhi': { aqi: 185, pm25: 78.5, pm10: 145.2, no2: 48.3, o3: 32.1, so2: 15.4, co: 1.8 },
  'mumbai': { aqi: 125, pm25: 45.3, pm10: 88.9, no2: 32.7, o3: 42.2, so2: 9.6, co: 1.1 },
  'kolkata': { aqi: 168, pm25: 65.8, pm10: 112.4, no2: 41.1, o3: 28.9, so2: 12.8, co: 1.5 },
  'chennai': { aqi: 95, pm25: 34.7, pm10: 68.8, no2: 24.4, o3: 38.3, so2: 7.9, co: 0.8 },
  'bangalore': { aqi: 82, pm25: 28.4, pm10: 52.1, no2: 19.9, o3: 35.7, so2: 5.2, co: 0.6 },
  'hyderabad': { aqi: 105, pm25: 38.7, pm10: 72.8, no2: 26.4, o3: 40.3, so2: 8.2, co: 0.9 },
  'pune': { aqi: 88, pm25: 32.4, pm10: 58.1, no2: 21.9, o3: 36.7, so2: 6.2, co: 0.7 },
  'london': { aqi: 45, pm25: 12.5, pm10: 18.2, no2: 28.3, o3: 42.1, so2: 5.4, co: 0.3 },
  'new york': { aqi: 38, pm25: 10.3, pm10: 15.9, no2: 32.7, o3: 38.2, so2: 4.6, co: 0.4 },
  'tokyo': { aqi: 42, pm25: 11.8, pm10: 17.4, no2: 25.1, o3: 35.9, so2: 3.8, co: 0.2 }
};

export const fetchCurrentAQI = async (cityName) => {
  const normalizedCity = cityName.toLowerCase().trim();
  
  try {
    console.log(`🔄 Trying OpenAQ API for: ${cityName}`);
    
    // Try OpenAQ first (most reliable free API)
    const openAQData = await fetchAQIFromOpenAQ(cityName);
    if (openAQData) {
      console.log('✅ Success with OpenAQ');
      return openAQData;
    }
  } catch (error) {
    console.log('❌ OpenAQ failed:', error.message);
  }

  try {
    console.log(`🔄 Trying AirVisual API for: ${cityName}`);
    
    // Try AirVisual as backup
    const airVisualData = await fetchAQIFromAirVisual(cityName);
    if (airVisualData) {
      console.log('✅ Success with AirVisual');
      return airVisualData;
    }
  } catch (error) {
    console.log('❌ AirVisual failed:', error.message);
  }

  // Fallback to local data
  console.log('🔄 Using fallback data');
  return generateFallbackData(cityName);
};

const generateFallbackData = (cityName) => {
  const normalizedCity = cityName.toLowerCase().trim();
  const baseline = fallbackData[normalizedCity] || fallbackData.delhi;
  
  // Add some random variation
  const variation = (Math.random() - 0.5) * 0.15;
  
  return {
    city: cityName,
    aqi: Math.max(10, Math.min(500, Math.round(baseline.aqi * (1 + variation)))),
    pollutants: {
      pm25: Math.max(5, baseline.pm25 * (1 + variation)),
      pm10: Math.max(10, baseline.pm10 * (1 + variation)),
      no2: Math.max(2, baseline.no2 * (1 + variation)),
      o3: Math.max(5, baseline.o3 * (1 + variation)),
      so2: Math.max(1, baseline.so2 * (1 + variation)),
      co: Math.max(0.1, baseline.co * (1 + variation))
    },
    coordinates: {},
    timestamp: new Date(),
    source: 'fallback',
    historical: generateHistoricalData(baseline.aqi)
  };
};

const generateHistoricalData = (currentAQI) => {
  const historical = [];
  const baseAQI = currentAQI;
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const variation = (Math.random() - 0.5) * 20;
    const weekendFactor = date.getDay() >= 5 ? 0.9 : 1.0;
    
    const aqi = Math.max(10, Math.min(500, Math.round(baseAQI * weekendFactor + variation)));
    
    historical.push({
      date: date.toISOString().split('T')[0],
      aqi: aqi,
      pm25: Math.max(5, (aqi * 0.4) + (Math.random() * 10))
    });
  }
  
  return historical;
};

// Get popular cities data at once
export const fetchMultipleCitiesAQI = async (cities) => {
  const promises = cities.map(city => 
    fetchCurrentAQI(city).catch(error => ({
      city: city,
      aqi: 0,
      error: error.message,
      source: 'error'
    }))
  );
  
  const results = await Promise.all(promises);
  return results.filter(result => !result.error);
};
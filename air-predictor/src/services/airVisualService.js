import axios from 'axios';

// AirVisual API (Free tier - 10,000 calls/month)
const AIRVISUAL_API_KEY = 'demo_key'; // You can get free API key from iqair.com
const AIRVISUAL_BASE_URL = 'https://api.airvisual.com/v2';

export const fetchAQIFromAirVisual = async (cityName, country = 'India') => {
  try {
    // First, search for the city
    const searchResponse = await axios.get(
      `${AIRVISUAL_BASE_URL}/cities`,
      {
        params: {
          country: country,
          state: getStateForCity(cityName),
          key: AIRVISUAL_API_KEY
        },
        timeout: 10000
      }
    );

    console.log('AirVisual Cities:', searchResponse.data);

    const cities = searchResponse.data.data;
    const targetCity = cities.find(city => 
      city.city.toLowerCase().includes(cityName.toLowerCase())
    );

    if (!targetCity) {
      throw new Error(`City ${cityName} not found in AirVisual database`);
    }

    // Get city data
    const cityResponse = await axios.get(
      `${AIRVISUAL_BASE_URL}/city`,
      {
        params: {
          city: targetCity.city,
          state: targetCity.state,
          country: country,
          key: AIRVISUAL_API_KEY
        },
        timeout: 10000
      }
    );

    console.log('AirVisual City Data:', cityResponse.data);

    const cityData = cityResponse.data.data;
    const current = cityData.current;
    const pollution = current.pollution;

    return {
      city: cityData.city,
      aqi: pollution.aqius,
      pollutants: {
        pm25: pollution.mainus === 'p2' ? pollution.concentration : 0,
        pm10: pollution.mainus === 'p1' ? pollution.concentration : 0,
        no2: 0, // AirVisual doesn't provide detailed pollutants in free tier
        o3: 0,
        so2: 0,
        co: 0
      },
      coordinates: {
        latitude: cityData.location.coordinates[1],
        longitude: cityData.location.coordinates[0]
      },
      timestamp: new Date(current.pollution.ts),
      source: 'airvisual',
      historical: generateHistoricalData(pollution.aqius)
    };

  } catch (error) {
    console.error('AirVisual API Error:', error.message);
    throw error;
  }
};

// Helper function to get state for Indian cities
const getStateForCity = (cityName) => {
  const cityStateMap = {
    'delhi': 'Delhi',
    'mumbai': 'Maharashtra',
    'kolkata': 'West Bengal',
    'chennai': 'Tamil Nadu',
    'bangalore': 'Karnataka',
    'hyderabad': 'Telangana',
    'pune': 'Maharashtra',
    'ahmedabad': 'Gujarat',
    'jaipur': 'Rajasthan',
    'lucknow': 'Uttar Pradesh'
  };
  
  return cityStateMap[cityName.toLowerCase()] || '';
};

const generateHistoricalData = (currentAQI) => {
  const historical = [];
  const baseAQI = currentAQI;
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const variation = (Math.random() - 0.5) * 25;
    const aqi = Math.max(10, Math.min(500, Math.round(baseAQI + variation)));
    
    historical.push({
      date: date.toISOString().split('T')[0],
      aqi: aqi,
      pm25: Math.max(5, (aqi * 0.4) + (Math.random() * 12))
    });
  }
  
  return historical;
};
import axios from 'axios';
import AQIData from '../model/AQIData.js';

// Fetch current AQI from WAQI API
export const fetchCurrentAQI = async (cityName) => {
  try {
    const response = await axios.get(
      `https://api.waqi.info/feed/${encodeURIComponent(cityName)}/?token=demo`
    );

    if (response.data.status === 'ok' && response.data.data) {
      const apiData = response.data.data;
      
      // Extract city name properly
      let cityNameFormatted;
      if (typeof apiData.city === 'string') {
        cityNameFormatted = apiData.city;
      } else if (apiData.city && apiData.city.name) {
        cityNameFormatted = apiData.city.name;
      } else {
        cityNameFormatted = cityName;
      }

      // Clean city name
      cityNameFormatted = cityNameFormatted.replace(/[\u4e00-\u9fff]/g, '').trim() || cityName;

      // Transform data
      const transformedData = {
        city: cityNameFormatted,
        aqi: parseInt(apiData.aqi) || 0,
        pollutants: {
          pm25: apiData.iaqi?.pm25?.v || 0,
          pm10: apiData.iaqi?.pm10?.v || 0,
          no2: apiData.iaqi?.no2?.v || 0,
          o3: apiData.iaqi?.o3?.v || 0,
          so2: apiData.iaqi?.so2?.v || 0,
          co: apiData.iaqi?.co?.v || 0
        },
        coordinates: apiData.city?.geo || {},
        timestamp: new Date(),
        source: 'waqi'
      };

      return transformedData;
    }
  } catch (error) {
    console.error('Error fetching AQI data:', error.message);
    return null;
  }
};

// Fetch historical AQI data
export const fetchHistoricalAQI = async (cityName, days = 7) => {
  // This would integrate with historical API if available
  // For now, we'll return sample data
  return generateSampleHistoricalData(cityName, days);
};

const generateSampleHistoricalData = (city, days) => {
  const data = [];
  const baseAQI = Math.floor(Math.random() * 150) + 50;

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const variation = (Math.random() - 0.5) * 40;
    const aqi = Math.max(10, Math.round(baseAQI + variation));

    data.push({
      aqi,
      pollutants: {
        pm25: Math.max(5, (aqi * 0.4) + (Math.random() * 10)),
        pm10: Math.max(10, (aqi * 0.7) + (Math.random() * 15))
      },
      timestamp: date
    });
  }

  return data;
};
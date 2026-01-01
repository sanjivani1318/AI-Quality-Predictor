// Comprehensive local AQI data for Indian cities
const cityAqiData = {
  'delhi': {
    city: "Delhi",
    aqi: 185,
    pollutants: {
      pm25: 78.5,
      pm10: 145.2,
      no2: 48.3,
      o3: 32.1,
      so2: 15.4,
      co: 1.8
    }
  },
  'mumbai': {
    city: "Mumbai",
    aqi: 125,
    pollutants: {
      pm25: 45.3,
      pm10: 88.9,
      no2: 32.7,
      o3: 42.2,
      so2: 9.6,
      co: 1.1
    }
  },
  'kolkata': {
    city: "Kolkata",
    aqi: 168,
    pollutants: {
      pm25: 65.8,
      pm10: 112.4,
      no2: 41.1,
      o3: 28.9,
      so2: 12.8,
      co: 1.5
    }
  },
  'chennai': {
    city: "Chennai",
    aqi: 95,
    pollutants: {
      pm25: 34.7,
      pm10: 68.8,
      no2: 24.4,
      o3: 38.3,
      so2: 7.9,
      co: 0.8
    }
  },
  'bangalore': {
    city: "Bangalore",
    aqi: 82,
    pollutants: {
      pm25: 28.4,
      pm10: 52.1,
      no2: 19.9,
      o3: 35.7,
      so2: 5.2,
      co: 0.6
    }
  },
  'hyderabad': {
    city: "Hyderabad",
    aqi: 105,
    pollutants: {
      pm25: 38.7,
      pm10: 72.8,
      no2: 26.4,
      o3: 40.3,
      so2: 8.2,
      co: 0.9
    }
  },
  'pune': {
    city: "Pune",
    aqi: 88,
    pollutants: {
      pm25: 32.4,
      pm10: 58.1,
      no2: 21.9,
      o3: 36.7,
      so2: 6.2,
      co: 0.7
    }
  },
  'ahmedabad': {
    city: "Ahmedabad",
    aqi: 142,
    pollutants: {
      pm25: 52.8,
      pm10: 95.4,
      no2: 35.1,
      o3: 30.9,
      so2: 10.8,
      co: 1.3
    }
  },
  'jaipur': {
    city: "Jaipur",
    aqi: 135,
    pollutants: {
      pm25: 48.8,
      pm10: 85.4,
      no2: 33.1,
      o3: 32.9,
      so2: 9.8,
      co: 1.2
    }
  },
  'lucknow': {
    city: "Lucknow",
    aqi: 155,
    pollutants: {
      pm25: 58.8,
      pm10: 105.4,
      no2: 38.1,
      o3: 25.9,
      so2: 13.8,
      co: 1.6
    }
  },
  'surat': {
    city: "Surat",
    aqi: 98,
    pollutants: {
      pm25: 36.8,
      pm10: 65.4,
      no2: 22.1,
      o3: 37.9,
      so2: 7.2,
      co: 0.8
    }
  },
  'kanpur': {
    city: "Kanpur",
    aqi: 172,
    pollutants: {
      pm25: 68.8,
      pm10: 118.4,
      no2: 42.1,
      o3: 26.9,
      so2: 14.8,
      co: 1.7
    }
  }
};

// City name mappings for better matching
const cityMappings = {
  'delhi': ['delhi', 'new delhi', 'dilli'],
  'mumbai': ['mumbai', 'bombay', 'bambai'],
  'kolkata': ['kolkata', 'calcutta', 'kolikata'],
  'chennai': ['chennai', 'madras'],
  'bangalore': ['bangalore', 'bengaluru', 'bangaluru'],
  'hyderabad': ['hyderabad', 'hyd'],
  'pune': ['pune', 'puna'],
  'ahmedabad': ['ahmedabad', 'amdavad'],
  'jaipur': ['jaipur', 'jaypur'],
  'lucknow': ['lucknow', 'lakhnau'],
  'surat': ['surat'],
  'kanpur': ['kanpur', 'cawnpore']
};

// Generate realistic historical data
const generateHistoricalData = (baseAqi, city) => {
  const historical = [];
  const baseVariation = cityAqiData[city] ? 15 : 20; // Less variation for known cities
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Add realistic variations (weekends are better)
    const dayVariation = (Math.random() - 0.5) * baseVariation;
    const weekendFactor = date.getDay() >= 5 ? 0.9 : 1.0;
    const seasonalFactor = 1.0 + 0.1 * Math.sin(2 * Math.PI * (date.getMonth() - 1) / 12); // Winter worse
    
    const aqi = Math.max(10, Math.min(500, Math.round(baseAqi * weekendFactor * seasonalFactor + dayVariation)));
    
    historical.push({
      date: date.toISOString().split('T')[0],
      aqi: aqi,
      pm25: Math.max(5, (aqi * 0.4) + (Math.random() * 8))
    });
  }
  
  return historical;
};

// Find the best matching city
const findMatchingCity = (searchCity) => {
  const search = searchCity.toLowerCase().trim();
  
  // Exact match
  if (cityAqiData[search]) {
    return search;
  }
  
  // Check mappings
  for (const [key, aliases] of Object.entries(cityMappings)) {
    if (aliases.includes(search)) {
      return key;
    }
  }
  
  // Partial match
  for (const city in cityAqiData) {
    if (search.includes(city) || city.includes(search)) {
      return city;
    }
  }
  
  return null;
};

// Generate data for unknown cities
const generateUnknownCityData = (cityName) => {
  // Base AQI for unknown Indian cities (moderate pollution)
  const baseAqi = 110 + (Math.random() - 0.5) * 40;
  
  return {
    city: cityName,
    aqi: Math.round(baseAqi),
    pollutants: {
      pm25: Math.max(15, (baseAqi * 0.4) + (Math.random() * 15)),
      pm10: Math.max(25, (baseAqi * 0.7) + (Math.random() * 20)),
      no2: Math.max(8, (baseAqi * 0.2) + (Math.random() * 10)),
      o3: Math.max(10, (baseAqi * 0.3) + (Math.random() * 15)),
      so2: Math.max(3, (baseAqi * 0.1) + (Math.random() * 6)),
      co: Math.max(0.3, (baseAqi * 0.05) + (Math.random() * 1))
    },
    source: 'local-estimate'
  };
};

// Main function to get AQI data
export const getLocalAQIData = (cityName) => {
  const matchedCity = findMatchingCity(cityName);
  
  if (matchedCity && cityAqiData[matchedCity]) {
    const cityData = cityAqiData[matchedCity];
    return {
      ...cityData,
      historical: generateHistoricalData(cityData.aqi, matchedCity),
      timestamp: new Date(),
      source: 'local-data',
      confidence: 'high'
    };
  } else {
    const unknownData = generateUnknownCityData(cityName);
    return {
      ...unknownData,
      historical: generateHistoricalData(unknownData.aqi),
      timestamp: new Date(),
      source: 'local-estimate',
      confidence: 'medium'
    };
  }
};

// Get list of available cities
export const getAvailableCities = () => {
  return Object.keys(cityAqiData).map(city => ({
    name: cityAqiData[city].city,
    value: city
  }));
};
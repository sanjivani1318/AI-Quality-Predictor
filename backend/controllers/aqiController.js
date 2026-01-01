import AQIData from '../model/AQIData.js';
import City from '../model/City.js';
import { fetchCurrentAQI, fetchHistoricalAQI } from '../services/aqiService.js';

// Get current AQI for a city
export const getCurrentAQI = async (req, res, next) => {
  try {
    const { city } = req.params;
    
    if (!city) {
      return res.status(400).json({ message: 'City name is required' });
    }

    // Try to get from database first
    let aqiData = await AQIData.findOne({ 
      city: new RegExp(city, 'i') 
    }).sort({ timestamp: -1 });

    // If not in database or data is old (> 1 hour), fetch from API
    if (!aqiData || (new Date() - aqiData.timestamp) > 3600000) {
      console.log(`🔄 Fetching fresh AQI data for ${city}`);
      const freshData = await fetchCurrentAQI(city);
      
      if (freshData) {
        // Save to database
        aqiData = new AQIData(freshData);
        await aqiData.save();
      } else {
        // If API fails, return the stale data if available
        if (!aqiData) {
          return res.status(404).json({ 
            message: 'AQI data not available for this city',
            usingSample: true
          });
        }
      }
    }

    res.json({
      success: true,
      data: aqiData,
      cached: (new Date() - aqiData.timestamp) < 3600000
    });

  } catch (error) {
    next(error);
  }
};

// Get historical AQI data
export const getHistoricalAQI = async (req, res, next) => {
  try {
    const { city } = req.params;
    const { days = 7 } = req.query;

    if (!city) {
      return res.status(400).json({ message: 'City name is required' });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const historicalData = await AQIData.find({
      city: new RegExp(city, 'i'),
      timestamp: { $gte: startDate }
    }).sort({ timestamp: 1 }).select('aqi pollutants timestamp').limit(100);

    // If insufficient data, generate sample data
    if (historicalData.length < 3) {
      const sampleData = generateSampleHistoricalData(city, parseInt(days));
      return res.json({
        success: true,
        data: sampleData,
        usingSample: true
      });
    }

    res.json({
      success: true,
      data: historicalData,
      usingSample: false
    });

  } catch (error) {
    next(error);
  }
};

// Get AQI for multiple cities
export const getMultipleCitiesAQI = async (req, res, next) => {
  try {
    const { cities } = req.body;
    
    if (!cities || !Array.isArray(cities)) {
      return res.status(400).json({ message: 'Cities array is required' });
    }

    const aqiData = await Promise.all(
      cities.map(async (city) => {
        try {
          const data = await AQIData.findOne({ 
            city: new RegExp(city, 'i') 
          }).sort({ timestamp: -1 });
          
          return data || null;
        } catch (error) {
          return null;
        }
      })
    );

    const validData = aqiData.filter(data => data !== null);

    res.json({
      success: true,
      data: validData,
      count: validData.length
    });

  } catch (error) {
    next(error);
  }
};

// Get cities with worst AQI
export const getWorstCities = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const worstCities = await AQIData.aggregate([
      {
        $sort: { timestamp: -1 }
      },
      {
        $group: {
          _id: "$city",
          latestAQI: { $first: "$aqi" },
          latestPollutants: { $first: "$pollutants" },
          timestamp: { $first: "$timestamp" }
        }
      },
      {
        $sort: { latestAQI: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);

    res.json({
      success: true,
      data: worstCities
    });

  } catch (error) {
    next(error);
  }
};

// Helper function to generate sample historical data
const generateSampleHistoricalData = (city, days) => {
  const data = [];
  const baseAQI = Math.floor(Math.random() * 150) + 50; // Random base between 50-200

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const variation = (Math.random() - 0.5) * 40;
    const aqi = Math.max(10, Math.round(baseAQI + variation));

    data.push({
      aqi,
      pollutants: {
        pm25: Math.max(5, (aqi * 0.4) + (Math.random() * 10)),
        pm10: Math.max(10, (aqi * 0.7) + (Math.random() * 15)),
        no2: Math.max(2, (aqi * 0.2) + (Math.random() * 8)),
        o3: Math.max(5, (aqi * 0.3) + (Math.random() * 12)),
        so2: Math.max(1, (aqi * 0.1) + (Math.random() * 5)),
        co: Math.max(0.1, (aqi * 0.05) + (Math.random() * 2))
      },
      timestamp: date,
      city
    });
  }

  return data;
};
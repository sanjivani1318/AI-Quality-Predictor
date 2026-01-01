// Simple ML-like prediction service
export const generateAQIPrediction = async (historicalData, days = 3) => {
  // Simple moving average with trend analysis
  const aqiValues = historicalData.map(d => d.aqi);
  const recentAverage = aqiValues.slice(-7).reduce((a, b) => a + b, 0) / 7;
  
  // Calculate trend
  const olderAverage = aqiValues.slice(-14, -7).reduce((a, b) => a + b, 0) / 7;
  const trend = recentAverage - olderAverage;
  
  // Seasonality factor (simple simulation)
  const now = new Date();
  const month = now.getMonth();
  const seasonality = month >= 10 || month <= 2 ? 1.1 : 0.9; // Higher in winter
  
  const predictions = [];
  
  for (let i = 1; i <= days; i++) {
    const basePrediction = recentAverage + (trend * i * 0.5);
    const randomVariation = (Math.random() - 0.5) * 20;
    const predictedAQI = Math.max(10, Math.min(500, Math.round(basePrediction * seasonality + randomVariation)));
    
    predictions.push({
      date: new Date(now.getTime() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      aqi: predictedAQI,
      confidence: Math.max(60, 90 - (i * 10)), // Confidence decreases with time
      trend: trend > 5 ? 'rising' : trend < -5 ? 'falling' : 'stable',
      pollutants: {
        pm25: Math.max(5, (predictedAQI * 0.4) + (Math.random() * 10)),
        pm10: Math.max(10, (predictedAQI * 0.7) + (Math.random() * 15))
      }
    });
  }
  
  return predictions;
};
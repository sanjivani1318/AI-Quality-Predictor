export const sampleData = [
  {
    city: "Delhi",
    aqi: 156,
    pollutants: {
      pm25: 68.5,
      pm10: 124.2,
      no2: 45.3,
      o3: 32.1,
      so2: 12.4,
      co: 1.2
    },
    historical: [
      { date: '2024-01-08', aqi: 142, pm25: 58.2 },
      { date: '2024-01-09', aqi: 148, pm25: 62.1 },
      { date: '2024-01-10', aqi: 152, pm25: 65.8 },
      { date: '2024-01-11', aqi: 149, pm25: 63.4 },
      { date: '2024-01-12', aqi: 155, pm25: 67.9 },
      { date: '2024-01-13', aqi: 158, pm25: 69.5 },
      { date: '2024-01-14', aqi: 156, pm25: 68.5 }
    ]
  },
  {
    city: "Mumbai",
    aqi: 112,
    pollutants: {
      pm25: 42.3,
      pm10: 78.9,
      no2: 28.7,
      o3: 45.2,
      so2: 8.6,
      co: 0.9
    },
    historical: [
      { date: '2024-01-08', aqi: 108, pm25: 40.1 },
      { date: '2024-01-09', aqi: 110, pm25: 41.5 },
      { date: '2024-01-10', aqi: 115, pm25: 43.8 },
      { date: '2024-01-11', aqi: 109, pm25: 40.9 },
      { date: '2024-01-12', aqi: 113, pm25: 42.8 },
      { date: '2024-01-13', aqi: 111, pm25: 41.9 },
      { date: '2024-01-14', aqi: 112, pm25: 42.3 }
    ]
  },
  {
    city: "Bangalore",
    aqi: 78,
    pollutants: {
      pm25: 28.4,
      pm10: 52.1,
      no2: 18.9,
      o3: 38.7,
      so2: 5.2,
      co: 0.6
    },
    historical: [
      { date: '2024-01-08', aqi: 75, pm25: 26.8 },
      { date: '2024-01-09', aqi: 77, pm25: 27.9 },
      { date: '2024-01-10', aqi: 80, pm25: 29.5 },
      { date: '2024-01-11', aqi: 76, pm25: 27.2 },
      { date: '2024-01-12', aqi: 79, pm25: 28.9 },
      { date: '2024-01-13', aqi: 78, pm25: 28.4 },
      { date: '2024-01-14', aqi: 78, pm25: 28.4 }
    ]
  },
  {
    city: "Chennai",
    aqi: 92,
    pollutants: {
      pm25: 34.7,
      pm10: 61.8,
      no2: 22.4,
      o3: 41.3,
      so2: 6.9,
      co: 0.7
    },
    historical: [
      { date: '2024-01-08', aqi: 88, pm25: 32.1 },
      { date: '2024-01-09', aqi: 90, pm25: 33.5 },
      { date: '2024-01-10', aqi: 94, pm25: 35.8 },
      { date: '2024-01-11', aqi: 89, pm25: 32.9 },
      { date: '2024-01-12', aqi: 93, pm25: 35.2 },
      { date: '2024-01-13', aqi: 91, pm25: 34.1 },
      { date: '2024-01-14', aqi: 92, pm25: 34.7 }
    ]
  },
  {
    city: "Kolkata",
    aqi: 134,
    pollutants: {
      pm25: 52.8,
      pm10: 96.4,
      no2: 35.1,
      o3: 28.9,
      so2: 10.8,
      co: 1.1
    },
    historical: [
      { date: '2024-01-08', aqi: 128, pm25: 48.9 },
      { date: '2024-01-09', aqi: 132, pm25: 51.4 },
      { date: '2024-01-10', aqi: 136, pm25: 53.7 },
      { date: '2024-01-11', aqi: 130, pm25: 49.8 },
      { date: '2024-01-12', aqi: 135, pm25: 53.1 },
      { date: '2024-01-13', aqi: 133, pm25: 51.9 },
      { date: '2024-01-14', aqi: 134, pm25: 52.8 }
    ]
  }
];

export const healthRecommendations = {
  good: {
    level: "Good (0-50)",
    message: "Air quality is satisfactory, and air pollution poses little or no risk.",
    recommendations: [
      "Enjoy outdoor activities",
      "Open windows for ventilation",
      "Perfect day for outdoor exercise"
    ]
  },
  moderate: {
    level: "Moderate (51-100)",
    message: "Air quality is acceptable. However, there may be a risk for some people.",
    recommendations: [
      "Unusually sensitive people should consider reducing prolonged outdoor exertion",
      "Keep windows closed if you have respiratory issues",
      "Consider wearing a mask if sensitive to air pollution"
    ]
  },
  unhealthySensitive: {
    level: "Unhealthy for Sensitive Groups (101-150)",
    message: "Members of sensitive groups may experience health effects.",
    recommendations: [
      "Sensitive groups should reduce outdoor activities",
      "People with heart or lung disease, older adults, and children should limit prolonged exertion",
      "Keep rescue medication handy if you have asthma"
    ]
  },
  unhealthy: {
    level: "Unhealthy (151-200)",
    message: "Some members of the general public may experience health effects.",
    recommendations: [
      "Everyone should reduce outdoor activities",
      "Sensitive groups should avoid outdoor exposure",
      "Wear N95 masks outdoors",
      "Use air purifiers indoors"
    ]
  },
  veryUnhealthy: {
    level: "Very Unhealthy (201-300)",
    message: "Health alert: The risk of health effects is increased for everyone.",
    recommendations: [
      "Avoid all outdoor activities",
      "Keep windows and doors closed",
      "Use air purifiers with HEPA filters",
      "Consider relocating if conditions persist"
    ]
  },
  hazardous: {
    level: "Hazardous (301+)",
    message: "Health warning of emergency conditions.",
    recommendations: [
      "Stay indoors with windows and doors closed",
      "Use high-efficiency air purifiers",
      "Wear N95 masks if going outside is unavoidable",
      "Follow emergency instructions from authorities"
    ]
  }
};
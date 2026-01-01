import mongoose from 'mongoose';

const aqiDataSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    index: true
  },
  aqi: {
    type: Number,
    required: true,
    min: 0,
    max: 500
  },
  pollutants: {
    pm25: { type: Number, default: 0 },
    pm10: { type: Number, default: 0 },
    no2: { type: Number, default: 0 },
    o3: { type: Number, default: 0 },
    so2: { type: Number, default: 0 },
    co: { type: Number, default: 0 }
  },
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  source: {
    type: String,
    default: 'waqi'
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
aqiDataSchema.index({ city: 1, timestamp: -1 });

// Virtual for AQI level
aqiDataSchema.virtual('aqiLevel').get(function() {
  const aqi = this.aqi;
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
});

export default mongoose.model('AQIData', aqiDataSchema);
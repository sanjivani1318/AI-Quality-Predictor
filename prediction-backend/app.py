from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import joblib
from datetime import datetime, timedelta
import requests
import os
from model.train_model import train_pollution_model, generate_features

app = Flask(__name__)
CORS(app)

# Global variables for model and scaler
model = None
scaler = None
feature_columns = None

def load_model():
    """Load the trained model and scaler"""
    global model, scaler, feature_columns
    try:
        model = joblib.load('model/pollution_model.pkl')
        scaler = joblib.load('model/scaler.pkl')
        feature_columns = ['day_of_year', 'day_sin', 'day_cos', 'weekday', 
                          'is_weekend', 'temp', 'humidity', 'wind_speed']
        print("✅ Model loaded successfully")
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        model = None
        scaler = None

def fetch_current_weather(city):
    """Fetch current weather data for a city (simulated)"""
    # In production, you'd use OpenWeatherMap API
    base_weather = {
        'temp': np.random.uniform(15, 35),  # Temperature between 15-35°C
        'humidity': np.random.uniform(40, 90),  # Humidity between 40-90%
        'wind_speed': np.random.uniform(5, 25)  # Wind speed between 5-25 km/h
    }
    
    # City-specific adjustments
    city_adjustments = {
        'delhi': {'temp': 5, 'humidity': -10, 'wind_speed': -5},
        'mumbai': {'temp': 3, 'humidity': 15, 'wind_speed': 8},
        'kolkata': {'temp': 4, 'humidity': 12, 'wind_speed': -3},
        'chennai': {'temp': 6, 'humidity': 10, 'wind_speed': 10},
        'bangalore': {'temp': -2, 'humidity': -5, 'wind_speed': 5}
    }
    
    city_key = city.lower()
    if city_key in city_adjustments:
        adj = city_adjustments[city_key]
        return {
            'temp': max(10, min(40, base_weather['temp'] + adj['temp'])),
            'humidity': max(30, min(95, base_weather['humidity'] + adj['humidity'])),
            'wind_speed': max(2, min(30, base_weather['wind_speed'] + adj['wind_speed']))
        }
    
    return base_weather

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/predict', methods=['POST'])
def predict_pollution():
    try:
        data = request.get_json()
        city = data.get('city', 'delhi')
        days = data.get('days', 7)
        
        if not model or not scaler:
            return jsonify({
                'error': 'Model not loaded. Please train the model first.',
                'using_fallback': True
            }), 503
        
        # Get current weather data
        current_weather = fetch_current_weather(city)
        
        # Generate predictions
        predictions = []
        current_date = datetime.now()
        
        for day in range(1, days + 1):
            prediction_date = current_date + timedelta(days=day)
            
            # Create features for prediction
            features = generate_features(prediction_date, current_weather)
            features_df = pd.DataFrame([features], columns=feature_columns)
            
            # Scale features
            features_scaled = scaler.transform(features_df)
            
            # Make prediction
            predicted_pm25 = model.predict(features_scaled)[0]
            predicted_aqi = pm25_to_aqi(predicted_pm25)
            
            # Add some randomness based on weather conditions
            weather_factor = (current_weather['wind_speed'] / 20) - (current_weather['humidity'] / 100)
            final_pm25 = max(5, predicted_pm25 * (1 + weather_factor * 0.2))
            final_aqi = pm25_to_aqi(final_pm25)
            
            predictions.append({
                'date': prediction_date.strftime('%Y-%m-%d'),
                'pm25': round(final_pm25, 1),
                'aqi': int(final_aqi),
                'aqi_level': get_aqi_level(final_aqi),
                'confidence': max(60, 95 - (day * 5)),
                'weather': {
                    'temp': round(current_weather['temp'], 1),
                    'humidity': int(current_weather['humidity']),
                    'wind_speed': round(current_weather['wind_speed'], 1)
                }
            })
        
        return jsonify({
            'city': city.title(),
            'predictions': predictions,
            'model_used': True,
            'prediction_date': current_date.strftime('%Y-%m-%d')
        })
        
    except Exception as e:
        print(f"Prediction error: {e}")
        return jsonify({
            'error': str(e),
            'using_fallback': True
        }), 500

@app.route('/api/train', methods=['POST'])
def train_model():
    try:
        data = request.get_json()
        cities = data.get('cities', ['delhi', 'mumbai', 'kolkata', 'chennai', 'bangalore'])
        
        success = train_pollution_model(cities)
        
        if success:
            load_model()  # Reload the newly trained model
            return jsonify({
                'message': 'Model trained successfully',
                'cities_trained': cities
            })
        else:
            return jsonify({
                'error': 'Model training failed'
            }), 500
            
    except Exception as e:
        return jsonify({
            'error': str(e)
        }), 500

@app.route('/api/fallback-predict', methods=['POST'])
def fallback_predict():
    """Fallback prediction when ML model is not available"""
    try:
        data = request.get_json()
        city = data.get('city', 'delhi')
        days = data.get('days', 7)
        
        # City-based baseline AQI
        city_baselines = {
            'delhi': 180, 'mumbai': 120, 'kolkata': 160, 
            'chennai': 90, 'bangalore': 80, 'default': 100
        }
        
        base_aqi = city_baselines.get(city.lower(), city_baselines['default'])
        predictions = []
        current_date = datetime.now()
        
        for day in range(1, days + 1):
            prediction_date = current_date + timedelta(days=day)
            
            # Simple prediction with seasonal variation
            day_of_year = prediction_date.timetuple().tm_yday
            seasonal_factor = 1.0 + 0.3 * np.sin(2 * np.pi * (day_of_year - 30) / 365)
            weekend_factor = 0.9 if prediction_date.weekday() >= 5 else 1.0
            random_variation = np.random.normal(0, 0.1)
            
            predicted_aqi = int(base_aqi * seasonal_factor * weekend_factor * (1 + random_variation))
            predicted_pm25 = aqi_to_pm25(predicted_aqi)
            
            predictions.append({
                'date': prediction_date.strftime('%Y-%m-%d'),
                'pm25': round(predicted_pm25, 1),
                'aqi': predicted_aqi,
                'aqi_level': get_aqi_level(predicted_aqi),
                'confidence': 70 - (day * 5),
                'weather': {
                    'temp': round(np.random.uniform(20, 35), 1),
                    'humidity': int(np.random.uniform(50, 85)),
                    'wind_speed': round(np.random.uniform(8, 20), 1)
                }
            })
        
        return jsonify({
            'city': city.title(),
            'predictions': predictions,
            'model_used': False,
            'using_fallback': True,
            'prediction_date': current_date.strftime('%Y-%m-%d')
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def pm25_to_aqi(pm25):
    """Convert PM2.5 concentration to AQI"""
    if pm25 <= 12.0:
        return linear_interpolation(pm25, 0, 50, 0, 12.0)
    elif pm25 <= 35.4:
        return linear_interpolation(pm25, 51, 100, 12.1, 35.4)
    elif pm25 <= 55.4:
        return linear_interpolation(pm25, 101, 150, 35.5, 55.4)
    elif pm25 <= 150.4:
        return linear_interpolation(pm25, 151, 200, 55.5, 150.4)
    elif pm25 <= 250.4:
        return linear_interpolation(pm25, 201, 300, 150.5, 250.4)
    else:
        return linear_interpolation(pm25, 301, 500, 250.5, 500.4)

def aqi_to_pm25(aqi):
    """Convert AQI to PM2.5 concentration (approximate)"""
    if aqi <= 50:
        return aqi * 12.0 / 50
    elif aqi <= 100:
        return 12.1 + (aqi - 51) * (35.4 - 12.1) / (100 - 51)
    elif aqi <= 150:
        return 35.5 + (aqi - 101) * (55.4 - 35.5) / (150 - 101)
    elif aqi <= 200:
        return 55.5 + (aqi - 151) * (150.4 - 55.5) / (200 - 151)
    elif aqi <= 300:
        return 150.5 + (aqi - 201) * (250.4 - 150.5) / (300 - 201)
    else:
        return 250.5 + (aqi - 301) * (500.4 - 250.5) / (500 - 301)

def linear_interpolation(C, I_low, I_high, C_low, C_high):
    """Linear interpolation for AQI calculation"""
    return round(((I_high - I_low) / (C_high - C_low)) * (C - C_low) + I_low)

def get_aqi_level(aqi):
    """Get AQI level description"""
    if aqi <= 50: return "Good"
    elif aqi <= 100: return "Moderate"
    elif aqi <= 150: return "Unhealthy for Sensitive Groups"
    elif aqi <= 200: return "Unhealthy"
    elif aqi <= 300: return "Very Unhealthy"
    else: return "Hazardous"

if __name__ == '__main__':
    # Load model on startup
    load_model()
    
    # Train model if it doesn't exist
    if not model:
        print("🔄 No model found. Training new model...")
        train_pollution_model()
        load_model()
    
    print("🚀 Starting Python ML Backend on http://localhost:5001")
    app.run(host='0.0.0.0', port=5001, debug=True)
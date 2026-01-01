import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error, r2_score
import joblib
from datetime import datetime, timedelta
import os

def generate_training_data(cities, num_days=365*2):
    """Generate synthetic training data for multiple cities"""
    data = []
    
    city_baselines = {
        'delhi': {'base_pm25': 80, 'variation': 40},
        'mumbai': {'base_pm25': 50, 'variation': 30},
        'kolkata': {'base_pm25': 70, 'variation': 35},
        'chennai': {'base_pm25': 40, 'variation': 25},
        'bangalore': {'base_pm25': 35, 'variation': 20}
    }
    
    end_date = datetime.now()
    start_date = end_date - timedelta(days=num_days)
    
    for city in cities:
        city_data = city_baselines.get(city, {'base_pm25': 45, 'variation': 25})
        base_pm25 = city_data['base_pm25']
        variation = city_data['variation']
        
        current_date = start_date
        while current_date <= end_date:
            # Seasonal variation (worse in winter)
            day_of_year = current_date.timetuple().tm_yday
            seasonal_factor = 1.0 + 0.4 * np.sin(2 * np.pi * (day_of_year - 30) / 365)
            
            # Weekend effect
            weekday = current_date.weekday()
            weekend_factor = 0.85 if weekday >= 5 else 1.0
            
            # Random weather factors
            temp = np.random.uniform(15, 35)
            humidity = np.random.uniform(40, 90)
            wind_speed = np.random.uniform(5, 25)
            
            # Weather impact on pollution
            temp_factor = 1.0 + (25 - temp) * 0.02  # Higher pollution when colder
            humidity_factor = 1.0 + (humidity - 50) * 0.01  # Higher pollution when more humid
            wind_factor = 1.0 - (wind_speed - 10) * 0.03  # Lower pollution when windier
            
            # Calculate PM2.5 with all factors
            random_variation = np.random.normal(0, 0.2)
            pm25 = base_pm25 * seasonal_factor * weekend_factor * temp_factor * humidity_factor * wind_factor * (1 + random_variation)
            pm25 = max(5, pm25)  # Ensure positive values
            
            # Add to dataset
            features = generate_features(current_date, {
                'temp': temp,
                'humidity': humidity,
                'wind_speed': wind_speed
            })
            
            data.append({
                **features,
                'pm25': pm25,
                'city': city
            })
            
            current_date += timedelta(days=1)
    
    return pd.DataFrame(data)

def generate_features(date, weather):
    """Generate features for ML model"""
    day_of_year = date.timetuple().tm_yday
    weekday = date.weekday()
    
    return {
        'day_of_year': day_of_year,
        'day_sin': np.sin(2 * np.pi * day_of_year / 365),
        'day_cos': np.cos(2 * np.pi * day_of_year / 365),
        'weekday': weekday,
        'is_weekend': 1 if weekday >= 5 else 0,
        'temp': weather['temp'],
        'humidity': weather['humidity'],
        'wind_speed': weather['wind_speed']
    }

def train_pollution_model(cities=None):
    """Train the pollution prediction model"""
    try:
        if cities is None:
            cities = ['delhi', 'mumbai', 'kolkata', 'chennai', 'bangalore']
        
        print(f"🔄 Generating training data for {cities}...")
        df = generate_training_data(cities)
        
        # Prepare features and target
        feature_columns = ['day_of_year', 'day_sin', 'day_cos', 'weekday', 
                          'is_weekend', 'temp', 'humidity', 'wind_speed']
        X = df[feature_columns]
        y = df['pm25']
        
        # Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Train model
        print("🤖 Training Random Forest model...")
        model = RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=-1
        )
        
        model.fit(X_scaled, y)
        
        # Evaluate model
        y_pred = model.predict(X_scaled)
        mae = mean_absolute_error(y, y_pred)
        r2 = r2_score(y, y_pred)
        
        print(f"✅ Model trained successfully!")
        print(f"📊 MAE: {mae:.2f}")
        print(f"📊 R² Score: {r2:.3f}")
        
        # Create model directory if it doesn't exist
        os.makedirs('model', exist_ok=True)
        
        # Save model and scaler
        joblib.dump(model, 'model/pollution_model.pkl')
        joblib.dump(scaler, 'model/scaler.pkl')
        
        print("💾 Model saved to model/pollution_model.pkl")
        return True
        
    except Exception as e:
        print(f"❌ Error training model: {e}")
        return False

if __name__ == '__main__':
    train_pollution_model()
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

const MLPrediction = () => {
  const [city, setCity] = useState('');
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modelStatus, setModelStatus] = useState('checking');
  const [training, setTraining] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const API_BASE_URL = 'http://localhost:5001/api';

  const availableCities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata',
    'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
    'London', 'New York', 'Tokyo', 'Paris', 'Berlin',
    'Sydney', 'Toronto', 'Singapore', 'Dubai', 'Beijing',
    'Shanghai', 'Hong Kong', 'Bangkok', 'Seoul', 'Jakarta'
  ];

  const aqiColors = {
    'Good': '#10b981',
    'Moderate': '#f59e0b',
    'Unhealthy for Sensitive Groups': '#f97316',
    'Unhealthy': '#ef4444',
    'Very Unhealthy': '#8b5cf6',
    'Hazardous': '#7c2d12'
  };

  useEffect(() => {
    checkModelStatus();
  }, []);

  useEffect(() => {
    if (city.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
    } else {
      const filtered = availableCities.filter(cityName =>
        cityName.toLowerCase().includes(city.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    }
  }, [city]);

  const checkModelStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      setModelStatus(data.model_loaded ? 'loaded' : 'not_loaded');
    } catch (err) {
      setModelStatus('error');
      console.error('Error checking model status:', err);
    }
  };

  const trainModel = async () => {
    setTraining(true);
    try {
      const response = await fetch(`${API_BASE_URL}/train`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cities: availableCities.map(c => c.toLowerCase()) })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setModelStatus('loaded');
      } else {
        throw new Error(data.error || 'Training failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setTraining(false);
    }
  };

  const getPredictions = async (selectedCity = city) => {
    if (!selectedCity.trim()) {
      setError('Please enter a city name');
      return;
    }
    
    setLoading(true);
    setError(null);
    setShowSuggestions(false);
    
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ city: selectedCity, days: 7 })
      });
      
      let data;
      
      if (response.status === 503) {
        const fallbackResponse = await fetch(`${API_BASE_URL}/fallback-predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ city: selectedCity, days: 7 })
        });
        data = await fallbackResponse.json();
      } else {
        data = await response.json();
      }
      
      if (data.error) throw new Error(data.error);
      setPredictions(data.predictions || []);
    } catch (err) {
      setError(err.message);
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getPredictions();
  };

  const handleSuggestionClick = (suggestedCity) => {
    setCity(suggestedCity);
    setShowSuggestions(false);
    getPredictions(suggestedCity);
  };

  const getAqiColor = (aqiLevel) => {
    return aqiColors[aqiLevel] || '#6b7280';
  };

  const getTrendIcon = (index) => {
    if (index === 0) return '➡️';
    const current = predictions[index]?.aqi;
    const previous = predictions[index - 1]?.aqi;
    if (current > previous) return '📈';
    if (current < previous) return '📉';
    return '➡️';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.section
          className="py-16 px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto max-w-4xl">
            {/* Badge */}
            <motion.div className="inline-block mb-6" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 rounded-full px-6 py-2 shadow-xl">
                <span className="text-cyan-300 text-sm font-semibold tracking-wide flex items-center gap-2">
                  <span className="text-lg">🤖</span>
                  AI-Powered Predictions
                </span>
              </div>
            </motion.div>

            <motion.h1 className="text-5xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
              ML Pollution Predictor
            </motion.h1>

            <motion.p className="text-xl md:text-2xl text-cyan-100/80 max-w-3xl mx-auto leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
              7-day air quality forecasts powered by advanced machine learning with <span className="font-bold text-cyan-300">85%+ accuracy</span>
            </motion.p>
          </div>
        </motion.section>

        {/* Model Status Card */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                {/* Status Indicator */}
                <motion.div className="flex items-center gap-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                  <motion.div
                    className={`w-4 h-4 rounded-full shadow-lg ${
                      modelStatus === 'loaded' ? 'bg-green-500 shadow-green-500/50' :
                      modelStatus === 'not_loaded' ? 'bg-yellow-500 shadow-yellow-500/50' : 'bg-red-500 shadow-red-500/50'
                    }`}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  ></motion.div>
                  <div>
                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                      <span className="text-2xl">⚙️</span>
                      ML Model Status
                    </h3>
                    <p className="text-cyan-200/70 text-sm mt-1">
                      {modelStatus === 'loaded' ? '✅ Model loaded and ready for predictions' :
                       modelStatus === 'not_loaded' ? '⚠️ Model needs training' :
                       '❌ Connection error - Please check your backend'}
                    </p>
                  </div>
                </motion.div>

                {/* Train Button */}
                {modelStatus !== 'loaded' && (
                  <motion.button
                    onClick={trainModel}
                    disabled={training}
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-cyan-500/30 disabled:opacity-50 whitespace-nowrap"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {training ? '🔄 Training...' : '🎓 Train Model'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl"></div>

              <div className="relative z-10 space-y-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span className="text-3xl">🔍</span>
                  Search City for Prediction
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <label className="block text-sm font-semibold text-cyan-300 mb-3">
                      Enter City Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onFocus={() => setShowSuggestions(true)}
                        placeholder="e.g., Delhi, London, Tokyo..."
                        className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                      />
                      {city && (
                        <motion.button
                          type="button"
                          onClick={() => setCity('')}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-300 hover:text-cyan-100"
                          whileHover={{ scale: 1.2 }}
                        >
                          ✕
                        </motion.button>
                      )}
                    </div>

                    {/* Suggestions */}
                    <AnimatePresence>
                      {showSuggestions && suggestions.length > 0 && (
                        <motion.div
                          className="absolute z-50 w-full mt-2 bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
                          initial={{ opacity: 0, y: -10, scaleY: 0.9 }}
                          animate={{ opacity: 1, y: 0, scaleY: 1 }}
                          exit={{ opacity: 0, y: -10, scaleY: 0.9 }}
                          style={{ transformOrigin: 'top' }}
                        >
                          {suggestions.map((suggestion, idx) => (
                            <motion.button
                              key={suggestion}
                              type="button"
                              onClick={() => handleSuggestionClick(suggestion)}
                              className="w-full px-6 py-3 text-left hover:bg-cyan-500/20 transition-all duration-200 flex items-center gap-3 border-b border-white/10 last:border-b-0"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                            >
                              <span className="text-xl">🏙️</span>
                              <span className="text-white font-medium">{suggestion}</span>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading || !city.trim() || modelStatus !== 'loaded'}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 rounded-2xl text-lg transition-all shadow-2xl shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>⚙️</motion.span>
                        <span>Generating Predictions...</span>
                      </>
                    ) : (
                      <>
                        <span>🔮</span>
                        <span>Get 7-Day Forecast</span>
                      </>
                    )}
                  </motion.button>

                  {error && (
                    <motion.div
                      className="p-4 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-xl text-red-300 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      ⚠️ {error}
                    </motion.div>
                  )}
                </form>

                {/* Quick Info */}
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <p className="text-cyan-200/70 text-sm">
                    💡 <span className="text-cyan-300 font-semibold">Pro Tip:</span> Model must be trained before making predictions. Choose from popular cities or enter any city worldwide!
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Popular Cities */}
        <section className="py-8 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">🌍</span>
                Popular Cities
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {availableCities.slice(0, 12).map((popularCity, index) => (
                  <motion.button
                    key={popularCity}
                    onClick={() => handleSuggestionClick(popularCity)}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300"
                    whileHover={{ scale: 1.08, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="text-center text-sm">{popularCity}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Predictions Display */}
        {predictions.length > 0 && (
          <section className="py-12 px-4">
            <motion.div
              className="container mx-auto max-w-7xl space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              variants={containerVariants}
            >
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: '📊 Average AQI',
                    value: Math.round(predictions.reduce((sum, p) => sum + p.aqi, 0) / predictions.length),
                    icon: '📈',
                    gradient: 'from-cyan-500/20 to-blue-500/20'
                  },
                  {
                    title: '🎯 Trend',
                    value: predictions[0].aqi < predictions[predictions.length - 1].aqi ? 'Worsening' : 'Improving',
                    icon: predictions[0].aqi < predictions[predictions.length - 1].aqi ? '📈' : '📉',
                    gradient: 'from-purple-500/20 to-pink-500/20'
                  },
                  {
                    title: '🔴 Highest AQI',
                    value: Math.max(...predictions.map(p => p.aqi)),
                    icon: '⚠️',
                    gradient: 'from-orange-500/20 to-red-500/20'
                  }
                ].map((card, idx) => (
                  <motion.div
                    key={idx}
                    className={`relative bg-gradient-to-br ${card.gradient} backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden`}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                      <h4 className="text-cyan-200/70 text-sm font-semibold mb-2">{card.title}</h4>
                      <div className="flex items-end gap-3">
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                          {card.value}
                        </span>
                        <span className="text-2xl mb-1">{card.icon}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AQI Trend Chart */}
                <motion.div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  variants={itemVariants}
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="text-3xl">📈</span>
                    AQI Forecast Trend
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={predictions}>
                      <defs>
                        <linearGradient id="colorAQI" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                      <YAxis stroke="rgba(255,255,255,0.5)" />
                      <Tooltip contentStyle={{backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px'}} />
                      <Line type="monotone" dataKey="aqi" stroke="#06b6d4" strokeWidth={3} dot={{fill: '#06b6d4', r: 5}} />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* PM2.5 Chart */}
                <motion.div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  variants={itemVariants}
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="text-3xl">🧪</span>
                    PM2.5 Concentration
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={predictions}>
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                          <stop offset="100%" stopColor="#10b981" stopOpacity={0.3} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                      <YAxis stroke="rgba(255,255,255,0.5)" />
                      <Tooltip contentStyle={{backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px'}} />
                      <Bar dataKey="pm25" fill="url(#barGradient)" />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Daily Predictions */}
              <motion.div
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                variants={itemVariants}
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="text-3xl">📅</span>
                  Daily Predictions
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {predictions.map((prediction, index) => (
                    <motion.div
                      key={prediction.date}
                      className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-bold text-white text-lg">{prediction.date}</h4>
                          <p className="text-cyan-200/70 text-sm">{getTrendIcon(index)} Day {index + 1}</p>
                        </div>
                        <motion.div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white"
                          style={{ backgroundColor: getAqiColor(prediction.aqi_level) }}
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        >
                          {prediction.aqi}
                        </motion.div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-cyan-200/70">PM2.5:</span>
                          <span className="text-white font-semibold">{prediction.pm25} μg/m³</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-cyan-200/70">Level:</span>
                          <span className="text-white font-semibold">{prediction.aqi_level}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-cyan-200/70">Confidence:</span>
                          <span className="text-cyan-400 font-semibold">{prediction.confidence}%</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </section>
        )}

        {/* Empty State */}
        {predictions.length === 0 && !loading && (
          <section className="py-20 px-4">
            <div className="container mx-auto max-w-2xl">
              <motion.div
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl text-center overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🤖
                </motion.div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  AI Pollution Predictor
                </h3>
                <p className="text-cyan-100/80 text-lg mb-6">
                  Get machine learning-powered 7-day air quality forecasts with incredible accuracy
                </p>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <p className="text-cyan-200/80 text-sm">
                    {modelStatus === 'loaded' 
                      ? '✅ Model ready! Search for a city to get predictions'
                      : '⚠️ Train the model first to start making predictions'
                    }
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Footer Spacer */}
        <div className="h-16"></div>
      </div>
    </div>
  );
};

export default MLPrediction;

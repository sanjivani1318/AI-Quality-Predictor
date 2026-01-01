import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import AQICard from '../components/AQICard';
import Loader from '../components/Loader';
import useAqiData from '../hooks/useAqiData';



const Prediction = () => {
  const [city, setCity] = useState('');
  const [submittedCity, setSubmittedCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hoveredSuggestion, setHoveredSuggestion] = useState(-1);
  const { data, loading, error, fetchAQIData } = useAqiData(submittedCity);

  const popularCities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai',
    'London', 'New York', 'Tokyo', 'Paris', 'Berlin',
    'Sydney', 'Toronto', 'Singapore', 'Dubai', 'Beijing'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      setSubmittedCity(city.trim());
      setShowSuggestions(false);
    }
  };

  const handleCitySelect = (selectedCity) => {
    setCity(selectedCity);
    setSubmittedCity(selectedCity);
    setShowSuggestions(false);
  };

 useEffect(() => {
  if (submittedCity) {
    fetchAQIData();
  }
}, [submittedCity, fetchAQIData]);



  useEffect(() => {
    if (city.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
    } else {
      const filtered = popularCities.filter(cityName =>
        cityName.toLowerCase().includes(city.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    }
  }, [city]);

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#10b981';
    if (aqi <= 100) return '#f59e0b';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#8b5cf6';
    return '#7c2d12';
  };

  const getAQIGradient = (aqi) => {
    if (aqi <= 50) return 'from-green-500 to-emerald-500';
    if (aqi <= 100) return 'from-yellow-500 to-amber-500';
    if (aqi <= 150) return 'from-orange-500 to-red-500';
    if (aqi <= 200) return 'from-red-500 to-red-600';
    if (aqi <= 300) return 'from-purple-500 to-indigo-600';
    return 'from-red-800 to-red-900';
  };

  const COLORS = ['#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e'];

  const getPollutantsForChart = (pollutants) => {
    if (!pollutants) return [];
    return Object.entries(pollutants)
      .filter(([_, value]) => value > 0)
      .map(([key, value]) => ({
        name: key.toUpperCase(),
        value: value
      }));
  };

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="relative z-10">
          <Loader />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.section
          className="py-20 px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto max-w-4xl">
            {/* Badge */}
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 rounded-full px-6 py-2 shadow-xl">
                <span className="text-cyan-300 text-sm font-semibold tracking-wide">
                  🌍 Global Air Quality Data
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Air Quality Prediction
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-cyan-100/80 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Get real-time air quality data for any city worldwide with AI-powered predictions and health insights
            </motion.p>
          </div>
        </motion.section>

        {/* Search Form */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-4xl">🔍</span>
                  Search Any City
                </h2>
                <p className="text-cyan-200/70 mb-8">Find air quality data for cities worldwide</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Search Input */}
                  <div className="relative">
                    <motion.div
                      className="relative"
                      whileFocus={{ scale: 1.02 }}
                    >
                      <label className="block text-sm font-semibold text-cyan-300 mb-3">
                        City Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          onFocus={() => setShowSuggestions(true)}
                          placeholder="Type any city (e.g., Tokyo, Paris, Mumbai...)"
                          className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                        />
                        {city && (
                          <motion.button
                            type="button"
                            onClick={() => setCity('')}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-300 hover:text-cyan-100 transition-colors"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            ✕
                          </motion.button>
                        )}
                      </div>

                      {/* Search Suggestions */}
                      <AnimatePresence>
                        {showSuggestions && suggestions.length > 0 && (
                          <motion.div
                            className="absolute z-50 w-full mt-2 bg-gradient-to-br from-slate-900 to-slate-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
                            initial={{ opacity: 0, y: -10, scaleY: 0.9 }}
                            animate={{ opacity: 1, y: 0, scaleY: 1 }}
                            exit={{ opacity: 0, y: -10, scaleY: 0.9 }}
                            transition={{ duration: 0.2 }}
                            style={{ transformOrigin: 'top' }}
                          >
                            {suggestions.map((suggestion, index) => (
                              <motion.button
                                key={suggestion}
                                type="button"
                                onClick={() => handleCitySelect(suggestion)}
                                onMouseEnter={() => setHoveredSuggestion(index)}
                                onMouseLeave={() => setHoveredSuggestion(-1)}
                                className={`w-full px-6 py-4 text-left transition-all duration-200 flex items-center gap-4 border-b border-white/10 last:border-b-0 ${
                                  hoveredSuggestion === index ? 'bg-cyan-500/20' : 'hover:bg-white/5'
                                }`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <span className="text-2xl">🏙️</span>
                                <div className="flex-1">
                                  <div className="font-semibold text-white">
                                    {suggestion}
                                  </div>
                                </div>
                                {hoveredSuggestion === index && (
                                  <motion.span
                                    className="text-cyan-400"
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                  >
                                    →
                                  </motion.span>
                                )}
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading || !city.trim()}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>⚙️</motion.span>
                        <span>Fetching Data...</span>
                      </>
                    ) : (
                      <>
                        <span>🔍</span>
                        <span>Check Air Quality</span>
                      </>
                    )}
                  </motion.button>

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      className={`p-4 rounded-xl text-sm border ${
                        error.includes('estimated') || error.includes('Using')
                          ? 'bg-yellow-500/20 border-yellow-500/30 text-yellow-300'
                          : 'bg-red-500/20 border-red-500/30 text-red-300'
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      ℹ️ {error}
                    </motion.div>
                  )}

                  {/* Help Text */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <p className="text-cyan-200/70 text-sm">
                      💡 <span className="text-cyan-300 font-semibold">Pro Tip:</span> Type any city name worldwide - works with 100+ global cities!
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Data Display */}
        {data && (
          <>
            {/* Current AQI Card */}
            <section className="py-16 px-4">
              <div className="container mx-auto max-w-4xl">
                <motion.div
                  className="mb-12"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="max-w-md mx-auto mb-6">
                    <AQICard 
                      aqi={data.aqi}
                      city={data.city}
                      pollutants={data.pollutants}
                      size="large"
                    />
                  </div>

                  {/* Data Source Badge */}
                  <motion.div
                    className="flex justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {data.source === 'fallback' ? (
                      <div className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-full px-6 py-2">
                        <span className="text-yellow-300 text-sm font-semibold flex items-center gap-2">
                          <motion.span animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>📊</motion.span>
                          Estimated Data (API Unavailable)
                        </span>
                      </div>
                    ) : (
                      <div className="bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-2">
                        <span className="text-green-300 text-sm font-semibold flex items-center gap-2">
                          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>✅</motion.span>
                          Live Data from API
                        </span>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Charts Section */}
            <section className="py-16 px-4">
              <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* AQI Trend Chart */}
                  <motion.div
                    className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Decorative Element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="text-3xl">📈</span>
                        AQI Trend
                      </h3>
                      <p className="text-cyan-200/70 text-sm mb-6">Last 7 days</p>
                      
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data.historical || []} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                          <defs>
                            <linearGradient id="colorAQI" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={getAQIColor(data.aqi)} stopOpacity={0.8}/>
                              <stop offset="95%" stopColor={getAQIColor(data.aqi)} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                          <YAxis stroke="rgba(255,255,255,0.5)" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'rgba(15,23,42,0.95)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: '12px',
                              boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                            }}
                            labelStyle={{ color: '#fff' }}
                            formatter={(value) => [value, 'AQI']}
                          />
                          <Line
                            type="monotone"
                            dataKey="aqi"
                            stroke={getAQIColor(data.aqi)}
                            strokeWidth={3}
                            dot={{ fill: getAQIColor(data.aqi), strokeWidth: 2, r: 5 }}
                            activeDot={{ r: 7 }}
                            isAnimationActive={true}
                            animationDuration={1500}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* Pollutant Composition */}
                  <motion.div
                    className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Decorative Element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl"></div>

                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="text-3xl">🧪</span>
                        Pollutant Mix
                      </h3>
                      <p className="text-cyan-200/70 text-sm mb-6">Composition breakdown</p>

                      {getPollutantsForChart(data.pollutants).length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={getPollutantsForChart(data.pollutants)}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              isAnimationActive={true}
                              animationDuration={1500}
                            >
                              {getPollutantsForChart(data.pollutants).map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'rgba(15,23,42,0.95)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '12px',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                              }}
                              labelStyle={{ color: '#fff' }}
                              formatter={(value) => [`${value} μg/m³`, 'Concentration']}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-64 flex items-center justify-center text-cyan-200/50">
                          📊 No detailed pollutant data available
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Air Quality Analysis */}
            <section className="py-16 px-4">
              <div className="container mx-auto max-w-5xl">
                <motion.div
                  className={`relative bg-gradient-to-br ${getAQIGradient(data.aqi)} backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl overflow-hidden`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                    animate={{ opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  ></motion.div>

                  <div className="relative z-10">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                      <span className="text-5xl">📍</span>
                      Analysis for {data.city}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Current Situation */}
                      <motion.div
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <span className="text-2xl">🌡️</span>
                          Current Situation
                        </h4>
                        <p className="text-white/90 leading-relaxed">
                          The air quality in <span className="font-bold text-lg">{data.city}</span> is currently{' '}
                          <span className="font-bold text-lg text-white">
                            {
                              data.aqi <= 50 ? 'Good' : 
                              data.aqi <= 100 ? 'Moderate' : 
                              data.aqi <= 150 ? 'Unhealthy for Sensitive Groups' :
                              data.aqi <= 200 ? 'Unhealthy' :
                              data.aqi <= 300 ? 'Very Unhealthy' : 'Hazardous'
                            }
                          </span>{' '}
                          with an AQI of <span className="font-mono font-bold text-2xl">{data.aqi}</span>.
                        </p>
                      </motion.div>

                      {/* Health Recommendations */}
                      <motion.div
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <span className="text-2xl">💊</span>
                          Health Recommendations
                        </h4>
                        <p className="text-white/90 leading-relaxed">
                          {data.aqi <= 50 ? '✅ Perfect day for outdoor activities and exercise.' :
                           data.aqi <= 100 ? '🟡 Air quality is acceptable for most people.' :
                           data.aqi <= 150 ? '🟠 Sensitive individuals should limit outdoor exertion.' :
                           data.aqi <= 200 ? '🔴 Everyone may experience health effects. Limit outdoor activities.' :
                           '💀 Avoid outdoor activities and wear masks if going outside.'}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          </>
        )}

        {/* Empty States */}
        {!data && !loading && submittedCity && (
          <section className="py-20 px-4">
            <div className="container mx-auto max-w-md">
              <motion.div
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl text-center overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10"></div>
                <div className="relative z-10">
                  <motion.div
                    className="text-6xl mb-6"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    🌍
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    City Not Found
                  </h3>
                  <p className="text-cyan-200/80 mb-4">
                    We couldn't find air quality data for <span className="font-semibold text-white">"{submittedCity}"</span>.
                  </p>
                  <p className="text-cyan-200/60 text-sm">
                    Try another city name or check the spelling.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {!data && !loading && !submittedCity && (
          <section className="py-20 px-4">
            <div className="container mx-auto max-w-2xl">
              <motion.div
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl text-center overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10"></div>
                <div className="relative z-10">
                  <motion.div
                    className="text-6xl mb-6"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    🌆
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Check Air Quality
                  </h3>
                  <p className="text-cyan-100/80 text-lg mb-6">
                    Enter any city name above to see real-time air quality data, trends, and personalized health recommendations.
                  </p>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <p className="text-cyan-200/80">
                      💡 <span className="text-cyan-300 font-semibold">Works with any city worldwide</span> - from New York to Tokyo, Paris to Sydney, and 100+ more!
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Footer Spacer */}
        <div className="h-16"></div>
      </div>

      {/* Custom Styles */}
     
    </div>
  );
};

export default Prediction;

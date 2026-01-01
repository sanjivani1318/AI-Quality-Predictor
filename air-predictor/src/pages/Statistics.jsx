import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import useAqiData from '../hooks/useAqiData';
import Loader from '../components/Loader';

const Statistics = () => {
  const [searchCity, setSearchCity] = useState('');
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [searchedCities, setSearchedCities] = useState(['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai']);
  const [citiesData, setCitiesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { data: cityData, loading: cityLoading } = useAqiData(selectedCity);

  const popularCities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai',
    'London', 'New York', 'Tokyo', 'Paris', 'Berlin',
    'Sydney', 'Toronto', 'Singapore', 'Dubai', 'Beijing'
  ];

  const COLORS = ['#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#ec4899'];

  const getAQIGradient = (aqi) => {
    if (aqi <= 50) return 'from-green-500 to-emerald-500';
    if (aqi <= 100) return 'from-yellow-500 to-amber-500';
    if (aqi <= 150) return 'from-orange-500 to-red-500';
    if (aqi <= 200) return 'from-red-500 to-red-600';
    if (aqi <= 300) return 'from-purple-500 to-indigo-600';
    return 'from-red-800 to-red-900';
  };

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#10b981';
    if (aqi <= 100) return '#f59e0b';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#8b5cf6';
    return '#7c2d12';
  };

  // Fetch data for searched cities
  useEffect(() => {
    const fetchSearchedCitiesData = async () => {
      setLoading(true);
      try {
        const promises = searchedCities.map(city =>
          fetch(`https://api.waqi.info/feed/${encodeURIComponent(city)}/?token=demo`)
            .then(res => res.json())
            .then(data => {
              if (data.status === 'ok') {
                return {
                  city: data.data.city?.name || city,
                  aqi: data.data.aqi || 0,
                  pollutants: {
                    pm25: data.data.iaqi?.pm25?.v || 0,
                    pm10: data.data.iaqi?.pm10?.v || 0,
                    no2: data.data.iaqi?.no2?.v || 0,
                    o3: data.data.iaqi?.o3?.v || 0,
                    so2: data.data.iaqi?.so2?.v || 0,
                    co: data.data.iaqi?.co?.v || 0
                  }
                };
              }
              return null;
            })
            .catch(() => null)
        );

        const results = await Promise.all(promises);
        const validData = results.filter(city => city !== null);
        setCitiesData(validData);
      } catch (error) {
        console.error('Error fetching cities data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchedCitiesData();
  }, [searchedCities]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim() && !searchedCities.includes(searchCity)) {
      const updatedCities = [searchCity, ...searchedCities.slice(0, 4)];
      setSearchedCities(updatedCities);
      setSelectedCity(searchCity);
      setSearchCity('');
      setShowSuggestions(false);
    } else if (searchCity.trim()) {
      setSelectedCity(searchCity);
      setSearchCity('');
      setShowSuggestions(false);
    }
  };

  const handleCitySelect = (city) => {
    setSearchCity('');
    setSelectedCity(city);
    setShowSuggestions(false);
    if (!searchedCities.includes(city)) {
      const updatedCities = [city, ...searchedCities.slice(0, 4)];
      setSearchedCities(updatedCities);
    }
  };

  const comparisonData = citiesData.map(city => ({
    name: city.city,
    aqi: city.aqi,
    pm25: city.pollutants.pm25,
    pm10: city.pollutants.pm10
  }));

  const pollutantData = cityData ? Object.entries(cityData.pollutants || {})
    .filter(([_, value]) => value > 0)
    .map(([key, value]) => ({
      name: key.toUpperCase(),
      value: value
    })) : [];

  const pieData = cityData ? Object.entries(cityData.pollutants || {})
    .filter(([_, value]) => value > 0)
    .map(([key, value]) => ({
      name: key.toUpperCase(),
      value: value
    })) : [];

  if (loading || cityLoading) {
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
                  📊 Comparative Analytics
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Air Quality Statistics
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-cyan-100/80 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Compare and analyze air quality trends across multiple cities worldwide
            </motion.p>
          </div>
        </motion.section>

        {/* Search Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

              <div className="relative z-10">
                {/* Search Form */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                      <span className="text-3xl">🔍</span>
                      Search & Compare Cities
                    </h3>
                    <p className="text-cyan-200/70">Add cities to your comparison dashboard</p>
                  </div>

                  <form onSubmit={handleSearch} className="space-y-4">
                    <div className="relative">
                      <label className="block text-sm font-semibold text-cyan-300 mb-3">
                        Add City to Comparison
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchCity}
                          onChange={(e) => {
                            setSearchCity(e.target.value);
                            setShowSuggestions(e.target.value.length > 0);
                          }}
                          onFocus={() => setShowSuggestions(true)}
                          placeholder="Type city name..."
                          className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                        />
                        {searchCity && (
                          <motion.button
                            type="button"
                            onClick={() => setSearchCity('')}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-300 hover:text-cyan-100"
                            whileHover={{ scale: 1.2 }}
                          >
                            ✕
                          </motion.button>
                        )}
                      </div>

                      {/* Suggestions */}
                      <AnimatePresence>
                        {showSuggestions && searchCity && (
                          <motion.div
                            className="absolute z-50 w-full mt-2 bg-slate-900 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
                            initial={{ opacity: 0, y: -10, scaleY: 0.9 }}
                            animate={{ opacity: 1, y: 0, scaleY: 1 }}
                            exit={{ opacity: 0, y: -10, scaleY: 0.9 }}
                            style={{ transformOrigin: 'top' }}
                          >
                            {popularCities
                              .filter(c => c.toLowerCase().includes(searchCity.toLowerCase()) && !searchedCities.includes(c))
                              .slice(0, 5)
                              .map((city, idx) => (
                                <motion.button
                                  key={city}
                                  type="button"
                                  onClick={() => handleCitySelect(city)}
                                  className="w-full px-6 py-3 text-left hover:bg-cyan-500/20 transition-all duration-200 flex items-center gap-3 border-b border-white/10 last:border-b-0"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.05 }}
                                >
                                  <span className="text-xl">🏙️</span>
                                  <span className="text-white font-medium">{city}</span>
                                </motion.button>
                              ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={!searchCity.trim()}
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 rounded-2xl transition-all duration-300 shadow-2xl shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Add to Comparison
                    </motion.button>
                  </form>

                  {/* Analyzed Cities */}
                  <div>
                    <p className="text-sm font-semibold text-cyan-300 mb-3">📍 Analyzed Cities</p>
                    <div className="flex flex-wrap gap-3">
                      {searchedCities.map((city, idx) => (
                        <motion.button
                          key={city}
                          onClick={() => handleCitySelect(city)}
                          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-sm border ${
                            selectedCity === city
                              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-cyan-300/50 shadow-lg shadow-cyan-500/30'
                              : 'bg-white/10 text-cyan-200 border-white/20 hover:bg-white/20 hover:border-white/30'
                          }`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {city}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Charts Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <div className="space-y-8">
              {/* City Comparison Chart */}
              {citiesData.length > 0 && (
                <motion.div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                      <span className="text-3xl">📊</span>
                      AQI Comparison Across Cities
                    </h3>
                    <p className="text-cyan-200/70 text-sm mb-6">Real-time air quality comparison</p>

                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                        <defs>
                          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                            <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.4} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={80} />
                        <YAxis stroke="rgba(255,255,255,0.5)" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'rgba(15,23,42,0.95)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '12px',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                          }}
                          labelStyle={{ color: '#fff' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px', color: 'rgba(255,255,255,0.7)' }} />
                        <Bar dataKey="aqi" fill="url(#barGradient)" name="AQI Level" isAnimationActive={true} animationDuration={1500} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pollutant Levels */}
                {cityData && pollutantData.length > 0 && (
                  <motion.div
                    className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-transparent rounded-full blur-2xl"></div>

                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        <span className="text-3xl">🧪</span>
                        Pollutant Levels
                      </h3>
                      <p className="text-cyan-200/70 text-sm mb-6">in {selectedCity}</p>

                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={pollutantData}>
                          <defs>
                            <linearGradient id="pollutantGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                              <stop offset="100%" stopColor="#059669" stopOpacity={0.4} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                          <YAxis stroke="rgba(255,255,255,0.5)" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'rgba(15,23,42,0.95)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: '12px'
                            }}
                            labelStyle={{ color: '#fff' }}
                            formatter={(value) => [`${value} μg/m³`, 'Concentration']}
                          />
                          <Bar dataKey="value" fill="url(#pollutantGradient)" name="Concentration" isAnimationActive={true} animationDuration={1500} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                )}

                {/* Pollutant Composition */}
                {cityData && pieData.length > 0 && (
                  <motion.div
                    className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl"></div>

                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                        <span className="text-3xl">🥧</span>
                        Pollutant Mix
                      </h3>
                      <p className="text-cyan-200/70 text-sm mb-6">Composition in {selectedCity}</p>

                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={pieData}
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
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'rgba(15,23,42,0.95)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              borderRadius: '12px'
                            }}
                            labelStyle={{ color: '#fff' }}
                            formatter={(value) => [`${value} μg/m³`, 'Concentration']}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Historical Trend */}
              {cityData && cityData.historical && (
                <motion.div
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                      <span className="text-3xl">📈</span>
                      AQI Trend
                    </h3>
                    <p className="text-cyan-200/70 text-sm mb-6">Last 7 days in {selectedCity}</p>

                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={cityData.historical} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <defs>
                          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={getAQIColor(cityData.aqi)} stopOpacity={0.8} />
                            <stop offset="95%" stopColor={getAQIColor(cityData.aqi)} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                        <YAxis stroke="rgba(255,255,255,0.5)" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'rgba(15,23,42,0.95)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '12px'
                          }}
                          labelStyle={{ color: '#fff' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="aqi"
                          stroke={getAQIColor(cityData.aqi)}
                          strokeWidth={3}
                          dot={{ fill: getAQIColor(cityData.aqi), strokeWidth: 2, r: 5 }}
                          activeDot={{ r: 7 }}
                          isAnimationActive={true}
                          animationDuration={1500}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Summary Statistics */}
        {cityData && (
          <section className="py-16 px-4">
            <div className="container mx-auto max-w-7xl">
              <motion.div
                className={`relative bg-gradient-to-br ${getAQIGradient(cityData.aqi)} backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl overflow-hidden`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                  animate={{ opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                ></motion.div>

                <div className="relative z-10">
                  <h3 className="text-4xl font-bold text-white mb-2 flex items-center gap-4">
                    <span className="text-5xl">📊</span>
                    Statistical Summary
                  </h3>
                  <p className="text-white/80 mb-8">Detailed metrics for {selectedCity}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      {
                        label: 'Current AQI',
                        value: cityData.aqi || 0,
                        icon: '📍',
                        gradient: 'from-white/20 to-white/5'
                      },
                      {
                        label: 'Min AQI (7d)',
                        value: cityData.historical ? Math.min(...cityData.historical.map(d => d.aqi)) : cityData.aqi || 0,
                        icon: '📉',
                        gradient: 'from-green-500/20 to-green-500/5'
                      },
                      {
                        label: 'Max AQI (7d)',
                        value: cityData.historical ? Math.max(...cityData.historical.map(d => d.aqi)) : cityData.aqi || 0,
                        icon: '📈',
                        gradient: 'from-red-500/20 to-red-500/5'
                      },
                      {
                        label: 'Avg AQI (7d)',
                        value: cityData.historical
                          ? (cityData.historical.reduce((sum, d) => sum + d.aqi, 0) / cityData.historical.length).toFixed(1)
                          : cityData.aqi || 0,
                        icon: '⚖️',
                        gradient: 'from-blue-500/20 to-blue-500/5'
                      }
                    ].map((stat, idx) => (
                      <motion.div
                        key={idx}
                        className={`bg-gradient-to-br ${stat.gradient} backdrop-blur-sm rounded-2xl p-6 border border-white/20`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-white/80 font-medium text-sm">{stat.label}</h4>
                          <span className="text-2xl">{stat.icon}</span>
                        </div>
                        <motion.div
                          className="text-4xl font-bold text-white"
                          key={stat.value}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          {stat.value}
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {!cityData && !loading && (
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
                    🔍
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Ready to Compare Cities
                  </h3>
                  <p className="text-cyan-100/80 text-lg mb-6">
                    Use the search above to add cities and compare their air quality statistics, trends, and pollutant compositions.
                  </p>
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <p className="text-cyan-200/80">
                      💡 <span className="text-cyan-300 font-semibold">Start by searching for your city</span> to see comprehensive air quality analysis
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
    </div>
  );
};

export default Statistics;

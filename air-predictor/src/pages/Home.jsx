import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiAlertTriangle, FiDroplet, FiWind, FiEye } from 'react-icons/fi';
import AQICard from '../components/AQICard';
import Loader from '../components/Loader';
import useAqiData from '../hooks/useAqiData';

const Home = () => {
  const [currentCity, setCurrentCity] = useState('Delhi');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { data, loading } = useAqiData(currentCity);

  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCity(prev => {
        const currentIndex = cities.indexOf(prev);
        return cities[(currentIndex + 1) % cities.length];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Floating particles
  const particles = Array.from({ length: 15 }, (_, i) => i);

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return { level: 'Good', gradient: 'from-green-500 to-emerald-600', icon: '✅', advice: 'Air quality is satisfactory' };
    if (aqi <= 100) return { level: 'Moderate', gradient: 'from-yellow-500 to-amber-600', icon: '🟡', advice: 'Air quality is acceptable' };
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive', gradient: 'from-orange-500 to-red-500', icon: '⚠️', advice: 'Sensitive individuals should limit outdoor activities' };
    if (aqi <= 200) return { level: 'Unhealthy', gradient: 'from-red-500 to-red-700', icon: '🔴', advice: 'Avoid outdoor activity' };
    if (aqi <= 300) return { level: 'Very Unhealthy', gradient: 'from-purple-600 to-indigo-700', icon: '💀', advice: 'Stay indoors' };
    return { level: 'Hazardous', gradient: 'from-red-800 to-black', icon: '🚨', advice: 'Emergency conditions' };
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const aqiInfo = data ? getAQILevel(data.aqi) : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-20">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/15 to-blue-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <motion.div
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle}
          className="absolute w-1 h-1 bg-cyan-400/20 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="py-16 px-4 md:py-24">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="inline-block mb-6">
                <motion.div
                  className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 rounded-full px-6 py-3 shadow-xl"
                  whileHover={{ scale: 1.05, borderColor: 'rgba(34, 211, 238, 0.5)' }}
                >
                  <span className="text-cyan-300 text-sm font-semibold tracking-wide flex items-center gap-2 justify-center">
                    <motion.span
                      className="relative flex h-3 w-3"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                    </motion.span>
                    Live Monitoring Active
                  </span>
                </motion.div>
              </motion.div>

              {/* Main Heading */}
              <motion.div variants={itemVariants}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400 mb-6 drop-shadow-2xl leading-tight">
                  Breathe
                  <span className="block text-4xl md:text-6xl lg:text-7xl mt-4 bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                    Smarter
                  </span>
                </h1>
              </motion.div>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl lg:text-2xl text-cyan-100/80 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
              >
                AI-powered air quality predictions with real-time monitoring
                <span className="block mt-2 text-base md:text-lg text-white/60">
                  Make informed decisions for your health and well-being
                </span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
              >
                <Link to="/current">
                  <motion.div
                    className="group relative bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 inline-flex items-center gap-3 cursor-pointer"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 0 40px rgba(6, 182, 212, 0.6)',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📊 Check AQI Now
                  </motion.div>
                </Link>

                <Link to="/prediction">
                  <motion.div
                    className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white font-semibold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-xl inline-flex items-center gap-3 cursor-pointer"
                    whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🔮 View Predictions
                  </motion.div>
                </Link>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                variants={itemVariants}
                className="mt-12 grid grid-cols-3 gap-6 md:gap-8 max-w-3xl mx-auto"
              >
                {[
                  { label: 'Cities', value: '100+', icon: '🌍' },
                  { label: 'Accuracy', value: '95%', icon: '🎯' },
                  { label: 'Updates', value: 'Live', icon: '⚡' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all duration-300 group"
                    whileHover={{ y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                  >
                    <div className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform">
                      {stat.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                      {stat.value}
                    </div>
                    <div className="text-sm text-cyan-200/70 mt-2 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== IMPROVED LIVE AIR QUALITY MONITOR SECTION ===== */}
        <section className="py-16 px-4 md:py-24 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                🌍 Live Air Quality Monitor
              </h2>
              <p className="text-cyan-200/70 text-lg">
                Real-time air quality data with detailed insights
              </p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader variant="glassmorphic" fullScreen={false} />
              </div>
            ) : data ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Main Monitor Card */}
                <div className={`relative bg-gradient-to-br ${aqiInfo.gradient} rounded-3xl p-8 md:p-10 text-white shadow-2xl overflow-hidden border border-white/20`}>
                  {/* Blurred Background */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className={`absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl`}></div>
                    <div className={`absolute -bottom-1/4 -left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl`}></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header */}
                    <motion.div
                      className="flex justify-between items-start mb-8"
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div>
                        <h3 className="text-5xl md:text-6xl font-black mb-1">{data.city}</h3>
                        <p className="text-white/80 text-lg">Current Air Quality Index</p>
                      </div>

                      {/* AQI Badge */}
                      <motion.div
                        className="bg-white/20 backdrop-blur-md rounded-3xl w-28 h-28 flex items-center justify-center shadow-xl border-2 border-white/30"
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                        whileHover={{ scale: 1.08 }}
                      >
                        <span className="text-6xl font-black">{data.aqi}</span>
                      </motion.div>
                    </motion.div>

                    {/* Status with Icon */}
                    <motion.div
                      className="mb-8 pb-8 border-b border-white/20"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex items-start gap-4">
                        <FiAlertTriangle className="w-8 h-8 text-yellow-300 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="text-3xl font-black mb-2">{aqiInfo.level}</h4>
                          <p className="text-white/80 text-sm leading-relaxed">
                            {aqiInfo.advice}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Progress Bar */}
                    <motion.div
                      className="mb-8"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-white/90 font-bold text-sm">AQI Progress</label>
                        <span className="text-white/70 text-sm font-semibold">{data.aqi}/500</span>
                      </div>
                      <div className="relative h-4 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
                        <motion.div
                          className="absolute h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min((data.aqi / 500) * 100, 100)}%` }}
                          transition={{ delay: 0.6, duration: 1.5, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>

                    {/* Pollutants Grid */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                      }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                        <span>🧪</span>
                        MAJOR POLLUTANTS
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {data.pollutants && Object.entries(data.pollutants).filter(([_, v]) => v > 0).slice(0, 4).map(([key, value], idx) => (
                          <motion.div
                            key={key}
                            className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 hover:bg-white/25 transition-all group"
                            variants={{
                              hidden: { opacity: 0, y: 20 },
                              visible: { opacity: 1, y: 0 }
                            }}
                            whileHover={{ y: -5, scale: 1.05 }}
                          >
                            <p className="text-cyan-300 font-bold text-xs mb-2 uppercase">{key}</p>
                            <p className="text-white text-2xl font-black">{Math.round(value)}</p>
                            <p className="text-white/60 text-xs">μg/m³</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Refresh Button */}
                  <motion.button
                    onClick={handleRefresh}
                    className="absolute top-6 right-6 p-3 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white transition-all backdrop-blur-sm"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={isRefreshing ? { rotate: 360 } : {}}
                    transition={{ duration: isRefreshing ? 1.5 : 0.3, repeat: isRefreshing ? Infinity : 0 }}
                  >
                    <FiRefreshCw className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Additional Insights Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Weather Information */}
                  <motion.div
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                  >
                    <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                      <span>🌤️</span>
                      Weather Conditions
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FiDroplet className="w-5 h-5 text-cyan-400" />
                          <span className="text-cyan-200/70 text-sm">Humidity</span>
                        </div>
                        <span className="text-white font-bold">65%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FiWind className="w-5 h-5 text-cyan-400" />
                          <span className="text-cyan-200/70 text-sm">Wind Speed</span>
                        </div>
                        <span className="text-white font-bold">12 km/h</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FiEye className="w-5 h-5 text-cyan-400" />
                          <span className="text-cyan-200/70 text-sm">Visibility</span>
                        </div>
                        <span className="text-white font-bold">10 km</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Health Recommendations */}
                  <motion.div
                    className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl rounded-2xl p-6 border border-cyan-400/30 hover:border-cyan-400/50 transition-all"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                  >
                    <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                      <span>💊</span>
                      Health Tips
                    </h4>
                    <p className="text-cyan-200/90 text-sm leading-relaxed">
                      {data.aqi <= 50
                        ? '✅ Perfect conditions! Feel free to exercise outdoors without any concerns.'
                        : data.aqi <= 100
                        ? '🟡 Air quality is good. You can exercise outdoors, but be mindful.'
                        : data.aqi <= 150
                        ? '⚠️ Sensitive individuals should limit intense outdoor activities.'
                        : data.aqi <= 200
                        ? '🔴 Everyone should reduce outdoor activities and use masks if necessary.'
                        : '🚨 Avoid all outdoor activities. Stay indoors and use air purifiers.'}
                    </p>
                  </motion.div>
                </div>

                {/* City Carousel Info */}
                <motion.div
                  className="text-center text-cyan-200/60 text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  <p>Auto-rotating through major Indian cities every 5 seconds • Last updated: {new Date().toLocaleTimeString()}</p>
                </motion.div>
              </motion.div>
            ) : null}
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                How It Works
              </h2>
              <p className="text-lg text-cyan-200/70 max-w-2xl mx-auto">
                Advanced technology meets environmental awareness
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '📊',
                  title: 'Real-time Monitoring',
                  description: 'Get live AQI data from monitoring stations worldwide with accurate pollutant levels.'
                },
                {
                  icon: '🤖',
                  title: 'AI Predictions',
                  description: 'Advanced ML models predict future air quality trends with 95% accuracy.'
                },
                {
                  icon: '💡',
                  title: 'Health Insights',
                  description: 'Personalized health recommendations based on current air quality.'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="relative h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:border-white/40">
                    <div className="relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg"
                        animate={{ rotate: [0, 10, 0], y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                        whileHover={{ scale: 1.15, rotate: 15 }}
                      >
                        {feature.icon}
                      </motion.div>

                      <h3 className="text-2xl font-bold text-white mb-4">
                        {feature.title}
                      </h3>

                      <p className="text-cyan-100/80 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-12 md:p-16 border border-white/30 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Ready to Breathe Smarter?
                </h2>
                <p className="text-lg text-cyan-100/80 mb-10 max-w-2xl mx-auto">
                  Start monitoring air quality in your area today
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link to="/current">
                    <motion.div
                      className="bg-white hover:bg-cyan-50 text-slate-900 font-bold py-4 px-12 rounded-2xl text-lg transition-all shadow-xl inline-block cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Get Started Free
                    </motion.div>
                  </Link>

                  <Link to="/about">
                    <motion.div
                      className="border-2 border-white/30 hover:border-white/50 text-white font-bold py-4 px-12 rounded-2xl text-lg transition-all backdrop-blur-sm inline-block cursor-pointer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn More
                    </motion.div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer Spacer */}
        <div className="h-16"></div>
      </div>
    </div>
  );
};

export default Home;

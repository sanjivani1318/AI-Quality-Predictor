import React from 'react';
import { motion } from 'framer-motion';

const AQICard = ({ aqi, city, pollutants, size = 'medium' }) => {
  const getAQILevel = (aqi) => {
    if (aqi <= 50)
      return {
        level: 'Good',
        gradient: 'from-green-500 to-emerald-500',
        gradientLight: 'from-green-500/20 to-emerald-500/20',
        icon: '✅',
        advice: 'Perfect conditions for outdoor activities'
      };
    if (aqi <= 100)
      return {
        level: 'Moderate',
        gradient: 'from-yellow-500 to-amber-500',
        gradientLight: 'from-yellow-500/20 to-amber-500/20',
        icon: '🟡',
        advice: 'Air quality is acceptable for most'
      };
    if (aqi <= 150)
      return {
        level: 'Unhealthy for Sensitive Groups',
        gradient: 'from-orange-500 to-red-500',
        gradientLight: 'from-orange-500/20 to-red-500/20',
        icon: '⚠️',
        advice: 'Sensitive individuals should limit outdoor activities'
      };
    if (aqi <= 200)
      return {
        level: 'Unhealthy',
        gradient: 'from-red-500 to-red-600',
        gradientLight: 'from-red-500/20 to-red-600/20',
        icon: '🔴',
        advice: 'Everyone may experience health effects'
      };
    if (aqi <= 300)
      return {
        level: 'Very Unhealthy',
        gradient: 'from-purple-500 to-indigo-600',
        gradientLight: 'from-purple-500/20 to-indigo-600/20',
        icon: '💀',
        advice: 'Health alert - Limit all outdoor activities'
      };
    return {
      level: 'Hazardous',
      gradient: 'from-red-800 to-red-900',
      gradientLight: 'from-red-800/20 to-red-900/20',
      icon: '🚨',
      advice: 'Avoid outdoor activities - Stay indoors'
    };
  };

  const aqiInfo = getAQILevel(aqi);
  const aqiPercentage = Math.min((aqi / 500) * 100, 100);
  const isLarge = size === 'large';

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, type: 'spring', stiffness: 100 }
    }
  };

  const pollutantVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4 }
    })
  };

  return (
    <motion.div
      className={`group relative overflow-hidden ${isLarge ? 'h-full' : ''}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Glassmorphic Card */}
      <div className={`relative bg-gradient-to-br ${aqiInfo.gradientLight} backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:border-white/40 group-hover:shadow-lg ${isLarge ? 'p-8 md:p-10' : 'p-6'}`}>
        {/* Animated Gradient Background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${aqiInfo.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="relative z-10">
          {/* Header */}
          <motion.div
            className="flex justify-between items-start mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <h3 className={`font-bold text-white mb-1 ${isLarge ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                {city}
              </h3>
              <p className="text-cyan-200/70 text-sm font-medium">
                Current Air Quality Index
              </p>
            </div>

            {/* AQI Badge */}
            <motion.div
              className={`bg-gradient-to-br ${aqiInfo.gradient} text-white font-black rounded-2xl flex items-center justify-center shadow-lg shadow-current/30 ${isLarge ? 'w-20 h-20 text-4xl' : 'w-16 h-16 text-2xl'}`}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ scale: 1.1 }}
            >
              {aqi}
            </motion.div>
          </motion.div>

          {/* Level and Icon */}
          <motion.div
            className="mb-6 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-3xl md:text-4xl">{aqiInfo.icon}</span>
            <div>
              <h2 className={`font-bold text-white ${isLarge ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                {aqiInfo.level}
              </h2>
              <p className="text-cyan-200/70 text-sm">
                {aqiInfo.advice}
              </p>
            </div>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-cyan-300">AQI Progress</span>
              <span className="text-xs text-cyan-200/70">{aqi}/500</span>
            </div>
            <div className="relative h-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${aqiInfo.gradient} rounded-full shadow-lg shadow-current/30`}
                initial={{ width: 0 }}
                animate={{ width: `${aqiPercentage}%` }}
                transition={{ duration: 1.5, ease: 'easeOut', type: 'spring' }}
              />
            </div>
          </motion.div>

          {/* Pollutants Section */}
          {pollutants && Object.keys(pollutants).length > 0 && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                <span className="text-lg">🧪</span>
                Major Pollutants
              </h4>

              {/* Pollutants Grid */}
              <div className={`grid gap-3 ${isLarge ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2'}`}>
                {Object.entries(pollutants)
                  .filter(([_, value]) => value > 0)
                  .slice(0, 6)
                  .map(([key, value], index) => (
                    <motion.div
                      key={key}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:bg-white/15 hover:border-white/20 transition-all duration-300 group/pollutant"
                      variants={pollutantVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <p className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-1">
                        {key}
                      </p>
                      <motion.p
                        className="text-lg font-black text-white"
                        key={value}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        {value}
                      </motion.p>
                      <p className="text-xs text-cyan-200/60">μg/m³</p>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          )}

          {/* Status Indicator */}
          <motion.div
            className="mt-6 pt-6 border-t border-white/10 flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.span
              className="relative flex h-2 w-2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </motion.span>
            <span className="text-xs text-cyan-300 font-medium">
              Live Data • Last Updated Now
            </span>
          </motion.div>
        </div>

        {/* Decorative Corner Elements */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl pointer-events-none"
          animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-white/5 to-transparent rounded-full blur-2xl pointer-events-none"
          animate={{ y: [0, -10, 0], x: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
      </div>
    </motion.div>
  );
};

export default AQICard;

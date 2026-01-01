import React from 'react';
import { motion } from 'framer-motion';

const PopularCities = ({ onCitySelect }) => {
  const popularCities = [
    { name: 'Delhi', country: 'India', emoji: '🏙️', region: 'Asia' },
    { name: 'Mumbai', country: 'India', emoji: '🌊', region: 'Asia' },
    { name: 'Bangalore', country: 'India', emoji: '💻', region: 'Asia' },
    { name: 'Kolkata', country: 'India', emoji: '🎭', region: 'Asia' },
    { name: 'Chennai', country: 'India', emoji: '🌴', region: 'Asia' },
    { name: 'London', country: 'UK', emoji: '🇬🇧', region: 'Europe' },
    { name: 'New York', country: 'USA', emoji: '🗽', region: 'Americas' },
    { name: 'Tokyo', country: 'Japan', emoji: '🗼', region: 'Asia' },
    { name: 'Paris', country: 'France', emoji: '🥖', region: 'Europe' },
    { name: 'Sydney', country: 'Australia', emoji: '🐨', region: 'Oceania' },
    { name: 'Dubai', country: 'UAE', emoji: '🏜️', region: 'Middle East' },
    { name: 'Singapore', country: 'Singapore', emoji: '🦁', region: 'Asia' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.4, type: 'spring', stiffness: 100 }
    }
  };

  const getRegionColor = (region) => {
    const colors = {
      'Asia': 'from-cyan-500/20 to-blue-500/20',
      'Europe': 'from-purple-500/20 to-pink-500/20',
      'Americas': 'from-teal-500/20 to-green-500/20',
      'Oceania': 'from-orange-500/20 to-yellow-500/20',
      'Middle East': 'from-rose-500/20 to-orange-500/20'
    };
    return colors[region] || 'from-cyan-500/20 to-blue-500/20';
  };

  const getRegionBorder = (region) => {
    const borders = {
      'Asia': 'border-cyan-400/30 hover:border-cyan-400/60',
      'Europe': 'border-purple-400/30 hover:border-purple-400/60',
      'Americas': 'border-teal-400/30 hover:border-teal-400/60',
      'Oceania': 'border-orange-400/30 hover:border-orange-400/60',
      'Middle East': 'border-rose-400/30 hover:border-rose-400/60'
    };
    return borders[region] || 'border-cyan-400/30 hover:border-cyan-400/60';
  };

  return (
    <motion.section
      className="relative py-12 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"
            animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          />
        </div>

        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <span className="text-4xl">🌍</span>
            Explore Popular Cities
          </h2>
          <p className="text-cyan-200/70 text-lg">
            Quick access to air quality data from cities around the world
          </p>
        </motion.div>

        {/* Cities Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {popularCities.map((city, index) => (
            <motion.button
              key={city.name}
              onClick={() => onCitySelect(city.name)}
              className={`relative group overflow-hidden bg-gradient-to-br ${getRegionColor(city.region)} backdrop-blur-xl rounded-2xl p-4 border-2 border-white/20 ${getRegionBorder(city.region)} transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20`}
              variants={itemVariants}
              whileHover={{ scale: 1.08, y: -8 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-start gap-2">
                {/* Emoji Icon */}
                <motion.span
                  className="text-3xl group-hover:scale-110 transition-transform duration-300"
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.1 }}
                >
                  {city.emoji}
                </motion.span>

                {/* City Name */}
                <div className="w-full text-left">
                  <h3 className="font-bold text-white text-base leading-tight group-hover:text-cyan-300 transition-colors">
                    {city.name}
                  </h3>
                  <p className="text-xs text-cyan-200/70 mt-0.5">
                    {city.country}
                  </p>
                </div>

                {/* Region Tag */}
                <motion.div
                  className="mt-2 px-2 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-semibold text-cyan-300"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.08 + 0.2 }}
                >
                  {city.region}
                </motion.div>
              </div>

              {/* Hover Arrow Indicator */}
              <motion.div
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
              >
                <span className="text-cyan-400 text-lg">→</span>
              </motion.div>

              {/* Bottom Accent Line */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                style={{ transformOrigin: 'left' }}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Footer Info */}
        <motion.div
          className="mt-10 p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl mt-1">💡</span>
            <div>
              <h4 className="text-white font-semibold mb-1">Quick Access Tips</h4>
              <p className="text-cyan-200/70 text-sm">
                Click any city to instantly view its current air quality data, 7-day forecast, and health recommendations. You can also search for any city worldwide in the search bar above.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PopularCities;

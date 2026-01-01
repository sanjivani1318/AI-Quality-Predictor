import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { healthRecommendations } from '../data/sampleData';

const Insights = () => {
  const [aqiInput, setAqiInput] = useState('');
  const [currentAqi, setCurrentAqi] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleAqiChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    if (value >= 0 && value <= 500) {
      setCurrentAqi(Math.min(500, Math.max(0, value)));
      setAqiInput(value);
    }
  };

  const handleSliderChange = (e) => {
    const value = parseInt(e.target.value);
    setCurrentAqi(value);
    setAqiInput(value);
  };

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return { bg: 'from-green-500 to-emerald-500', light: 'green', label: 'Good', text: 'text-green-400' };
    if (aqi <= 100) return { bg: 'from-yellow-500 to-amber-500', light: 'yellow', label: 'Moderate', text: 'text-yellow-400' };
    if (aqi <= 150) return { bg: 'from-orange-500 to-amber-600', light: 'orange', label: 'Unhealthy for Sensitive', text: 'text-orange-400' };
    if (aqi <= 200) return { bg: 'from-red-500 to-red-600', light: 'red', label: 'Unhealthy', text: 'text-red-400' };
    if (aqi <= 300) return { bg: 'from-purple-500 to-indigo-600', light: 'purple', label: 'Very Unhealthy', text: 'text-purple-400' };
    return { bg: 'from-red-800 to-red-900', light: 'red', label: 'Hazardous', text: 'text-red-400' };
  };

  const getHealthRecommendation = (aqi) => {
    if (aqi <= 50) return healthRecommendations.good;
    if (aqi <= 100) return healthRecommendations.moderate;
    if (aqi <= 150) return healthRecommendations.unhealthySensitive;
    if (aqi <= 200) return healthRecommendations.unhealthy;
    if (aqi <= 300) return healthRecommendations.veryUnhealthy;
    return healthRecommendations.hazardous;
  };

  const recommendation = getHealthRecommendation(currentAqi);
  const aqiColor = getAQIColor(currentAqi);
  const aqiPercentage = (currentAqi / 500) * 100;

  const precautionaryMeasures = [
    {
      level: 'All Levels',
      icon: '✓',
      measures: [
        'Check air quality regularly',
        'Keep indoor plants that purify air',
        'Stay hydrated',
        'Maintain good indoor ventilation when air quality is good'
      ],
      gradient: 'from-cyan-500/20 to-blue-500/20'
    },
    {
      level: 'Moderate to Unhealthy',
      icon: '⚠️',
      measures: [
        'Use air purifiers with HEPA filters',
        'Keep windows closed during high pollution hours',
        'Avoid strenuous outdoor activities',
        'Wear N95 masks when going outside'
      ],
      gradient: 'from-orange-500/20 to-red-500/20'
    },
    {
      level: 'Very Unhealthy to Hazardous',
      icon: '🚨',
      measures: [
        'Stay indoors as much as possible',
        'Use high-efficiency air purifiers',
        'Create a clean room in your home',
        'Follow emergency health advisories'
      ],
      gradient: 'from-red-500/20 to-purple-500/20'
    }
  ];

  const aqiScale = [
    { range: '0-50', level: 'Good', color: 'from-green-500 to-emerald-500', description: 'Air quality is satisfactory' },
    { range: '51-100', level: 'Moderate', color: 'from-yellow-500 to-amber-500', description: 'Acceptable air quality' },
    { range: '101-150', level: 'Unhealthy for Sensitive', color: 'from-orange-500 to-amber-600', description: 'Sensitive groups affected' },
    { range: '151-200', level: 'Unhealthy', color: 'from-red-500 to-red-600', description: 'Everyone may be affected' },
    { range: '201-300', level: 'Very Unhealthy', color: 'from-purple-500 to-indigo-600', description: 'Health alert' },
    { range: '301+', level: 'Hazardous', color: 'from-red-800 to-red-900', description: 'Health warning' }
  ];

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
                  📊 Health & Safety Insights
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Personalized Health Tips
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-cyan-100/80 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Get real-time health recommendations based on current air quality conditions
            </motion.p>
          </div>
        </motion.section>

        {/* Interactive AQI Control Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-4xl">🎚️</span>
                  Check Your AQI
                </h2>
                <p className="text-cyan-200/70 mb-8">Enter or adjust the AQI value to see personalized recommendations</p>

                <div className="space-y-8">
                  {/* Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-cyan-300 font-semibold">AQI Level</label>
                      <motion.div
                        className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${aqiColor.bg}`}
                        key={currentAqi}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {currentAqi}
                      </motion.div>
                    </div>

                    <motion.input
                      type="range"
                      min="0"
                      max="500"
                      value={currentAqi}
                      onChange={handleSliderChange}
                      onMouseDown={() => setIsDragging(true)}
                      onMouseUp={() => setIsDragging(false)}
                      className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer slider accent-cyan-500 focus:outline-none"
                      style={{
                        background: `linear-gradient(to right, rgb(6, 182, 212) 0%, rgb(6, 182, 212) ${aqiPercentage}%, rgba(255,255,255,0.1) ${aqiPercentage}%, rgba(255,255,255,0.1) 100%)`
                      }}
                    />

                    {/* Scale Labels */}
                    <div className="flex justify-between text-xs text-cyan-300/60 mt-2">
                      <span>0</span>
                      <span>125</span>
                      <span>250</span>
                      <span>375</span>
                      <span>500</span>
                    </div>
                  </div>

                  {/* Progress Bar Visualization */}
                  <div className="space-y-3">
                    <p className="text-cyan-300 font-semibold">Status Level</p>
                    <div className="relative h-8 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${aqiColor.bg} rounded-full shadow-lg`}
                        initial={{ width: 0 }}
                        animate={{ width: `${aqiPercentage}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.span
                          className="text-sm font-bold text-white drop-shadow-lg"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          {aqiColor.label}
                        </motion.span>
                      </div>
                    </div>
                  </div>

                  {/* Number Input */}
                  <div>
                    <label className="block text-cyan-300 font-semibold mb-3">Or Enter AQI Directly</label>
                    <input
                      type="number"
                      value={aqiInput}
                      onChange={handleAqiChange}
                      placeholder="Enter AQI (0-500)"
                      min="0"
                      max="500"
                      className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl font-semibold text-lg"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Current Recommendation Card */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              className={`relative bg-gradient-to-br ${aqiColor.bg} backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl overflow-hidden`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              key={currentAqi}
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              ></motion.div>

              <div className="relative z-10">
                <div className="text-center mb-10">
                  <motion.div
                    className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30 mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: 'spring' }}
                  >
                    <span className="text-white font-bold text-2xl">
                      AQI: {currentAqi} - {aqiColor.label}
                    </span>
                  </motion.div>

                  <motion.p
                    className="text-2xl md:text-3xl text-white font-bold leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    {recommendation.message}
                  </motion.p>
                </div>

                {/* Recommendations List */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="text-3xl">💡</span>
                    Recommended Actions
                  </h3>
                  <div className="space-y-4">
                    {recommendation.recommendations.map((rec, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start gap-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                      >
                        <motion.div
                          className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1 font-bold text-white"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                        >
                          {index + 1}
                        </motion.div>
                        <span className="text-white/90 text-lg leading-relaxed pt-1">
                          {rec}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* AQI Scale Reference */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-5xl">📈</span>
                AQI Scale Reference
              </h2>
              <p className="text-cyan-200/70 text-lg">Understand air quality levels and their implications</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aqiScale.map((item, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className={`relative h-full bg-gradient-to-br ${item.color} backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:border-white/40`}>
                    {/* Decorative Badge */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center font-bold text-white text-sm border border-white/30">
                      {index + 1}
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {item.range}
                      </h3>
                      <h4 className="text-lg font-semibold text-white/90 mb-3">
                        {item.level}
                      </h4>
                      <p className="text-white/80">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Accent */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-white/40"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.8 }}
                      style={{ transformOrigin: 'left' }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Precautionary Measures */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-5xl">🛡️</span>
                Precautionary Measures
              </h2>
              <p className="text-cyan-200/70 text-lg">Practical steps to protect your health at different AQI levels</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {precautionaryMeasures.map((category, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className={`relative h-full bg-gradient-to-br ${category.gradient} backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-cyan-500/20 group-hover:border-white/40`}>
                    {/* Icon Container */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl mb-6 border border-white/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      {category.icon}
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-6">
                      {category.level}
                    </h3>

                    <ul className="space-y-4">
                      {category.measures.map((measure, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.15 + idx * 0.08 }}
                        >
                          <motion.div
                            className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                          ></motion.div>
                          <span className="text-white/90 leading-relaxed">
                            {measure}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Long-term Health Tips */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              className="relative bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-12 md:p-16 border border-white/20 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Animated Background Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"
                animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
                transition={{ duration: 15, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              ></motion.div>

              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="text-6xl">❤️</span>
                  Long-term Health Protection
                </h2>
                <p className="text-cyan-200/80 text-lg mb-10">
                  Build sustainable habits for better respiratory health
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    {
                      title: 'Indoor Air Quality',
                      icon: '🏠',
                      tips: [
                        'Use air purifiers with HEPA filters',
                        'Maintain proper ventilation',
                        'Keep indoor plants that purify air',
                        'Regular cleaning to reduce dust'
                      ]
                    },
                    {
                      title: 'Lifestyle Adjustments',
                      icon: '🏃',
                      tips: [
                        'Monitor air quality regularly',
                        'Plan outdoor activities when AQI is lower',
                        'Use appropriate masks when needed',
                        'Stay informed about pollution forecasts'
                      ]
                    }
                  ].map((section, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.2 }}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                    >
                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <span className="text-4xl">{section.icon}</span>
                        {section.title}
                      </h3>
                      <ul className="space-y-3">
                        {section.tips.map((tip, tipIdx) => (
                          <motion.li
                            key={tipIdx}
                            className="flex items-start gap-3 text-cyan-100/90"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 + tipIdx * 0.1 }}
                          >
                            <span className="text-lg mt-1">•</span>
                            <span>{tip}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer Spacer */}
        <div className="h-16"></div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        input[type='range'] {
          -webkit-appearance: none;
          appearance: none;
        }

        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #0ea5e9);
          cursor: pointer;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.6);
          border: 3px solid white;
          transition: all 0.3s ease;
        }

        input[type='range']::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 30px rgba(6, 182, 212, 0.8);
        }

        input[type='range']::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #0ea5e9);
          cursor: pointer;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.6);
          border: 3px solid white;
          transition: all 0.3s ease;
        }

        input[type='range']::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 30px rgba(6, 182, 212, 0.8);
        }
      `}</style>
    </div>
  );
};

export default Insights;

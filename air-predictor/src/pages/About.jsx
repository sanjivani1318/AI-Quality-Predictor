import React, { useState } from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const [selectedPollutant, setSelectedPollutant] = useState(null);

  const pollutants = [
    {
      name: 'PM2.5',
      description: 'Fine particulate matter smaller than 2.5 micrometers that can penetrate deep into lungs.',
      effects: 'Respiratory issues, cardiovascular problems',
      icon: '💨',
      color: 'from-red-500 to-orange-500',
      severity: 'Critical',
      sources: 'Vehicle emissions, industrial processes, wildfires'
    },
    {
      name: 'PM10',
      description: 'Coarse particles smaller than 10 micrometers that can irritate eyes, nose, and throat.',
      effects: 'Eye and throat irritation, breathing difficulties',
      icon: '🌫️',
      color: 'from-orange-500 to-yellow-500',
      severity: 'High',
      sources: 'Dust, construction sites, pollen'
    },
    {
      name: 'NO₂',
      description: 'Nitrogen dioxide from vehicle emissions and industrial processes.',
      effects: 'Asthma exacerbation, respiratory inflammation',
      icon: '🚗',
      color: 'from-yellow-500 to-amber-500',
      severity: 'Moderate',
      sources: 'Motor vehicles, power plants, industrial facilities'
    },
    {
      name: 'O₃',
      description: 'Ground-level ozone formed by chemical reactions between pollutants.',
      effects: 'Chest pain, coughing, throat irritation',
      icon: '☀️',
      color: 'from-cyan-500 to-blue-500',
      severity: 'Moderate',
      sources: 'Sunlight reaction with NOx and VOCs'
    },
    {
      name: 'CO',
      description: 'Carbon monoxide from incomplete combustion of fossil fuels.',
      effects: 'Headaches, dizziness, vision problems',
      icon: '🔥',
      color: 'from-purple-500 to-pink-500',
      severity: 'High',
      sources: 'Vehicle exhaust, heating systems, industrial processes'
    },
    {
      name: 'SO₂',
      description: 'Sulfur dioxide from burning fossil fuels containing sulfur.',
      effects: 'Breathing difficulties, respiratory illness',
      icon: '🏭',
      color: 'from-indigo-500 to-purple-500',
      severity: 'Moderate',
      sources: 'Coal-fired power plants, petroleum refineries'
    }
  ];

  const stats = [
    { value: '100+', label: 'Cities Monitored', icon: '🌆' },
    { value: '95%', label: 'Prediction Accuracy', icon: '🎯' },
    { value: '24/7', label: 'Real-time Updates', icon: '⚡' },
    { value: '50K+', label: 'Active Users', icon: '👥' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.section
          className="py-24 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto text-center">
            {/* Badge */}
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 rounded-full px-6 py-2 shadow-xl">
                <span className="text-cyan-300 text-sm font-semibold tracking-wide">
                  About Our Platform
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-8xl font-black mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400">
                AirPredict
              </span>
            </motion.h1>

            <motion.p
              className="max-w-4xl mx-auto text-xl md:text-2xl text-cyan-100/80 leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              We combine <span className="text-cyan-400 font-semibold">advanced machine learning</span>, multi-source monitoring, and thoughtful design to deliver reliable air quality insights and personalized health advice.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <button className="group bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 hover:scale-105 flex items-center gap-2">
                Learn More
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white font-semibold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-xl hover:scale-105">
                Contact Us
              </button>
            </motion.div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl hover:bg-white/10 transition-all duration-300 hover:scale-105 overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="text-4xl mb-3">{stat.icon}</div>
                    <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-cyan-200/70 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission + Features */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              {/* Mission Card */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="inline-block bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-full px-5 py-2 mb-4">
                  <span className="text-cyan-300 text-sm font-semibold">Our Mission</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                  Empowering Communities Through
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mt-2">
                    Data-Driven Insights
                  </span>
                </h2>
                
                <p className="text-cyan-100/80 text-lg leading-relaxed">
                  AirPredict leverages data science and real-time monitoring to forecast air quality, help communities plan safer activities, and empower individuals with health-first recommendations.
                </p>
                
                <p className="text-cyan-100/70 leading-relaxed">
                  We fuse satellite data, governmental monitors, and local sensors into robust models, continuously validating predictions with live measurements to ensure accuracy you can trust.
                </p>

                {/* Key Points */}
                <div className="grid grid-cols-2 gap-4 pt-6">
                  {['Real-time Data', 'AI Powered', 'Health Focused', 'Global Coverage'].map((point, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                      <span className="text-white font-medium text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Features Card */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-full blur-2xl"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                      <span className="text-4xl">🚀</span>
                      Key Features
                    </h3>
                    
                    <ul className="space-y-5">
                      {[
                        { icon: '📊', text: 'Real-time AQI monitoring across major cities' },
                        { icon: '🔮', text: 'Short & mid-term forecasts with 95% accuracy' },
                        { icon: '🧪', text: 'Pollutant breakdown & historical trends' },
                        { icon: '💊', text: 'Personalized health guidance & alerts' }
                      ].map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start gap-4 group"
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform border border-white/10">
                            {feature.icon}
                          </div>
                          <span className="text-cyan-100/90 text-lg leading-relaxed pt-2 flex-1">
                            {feature.text}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pollutants Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Major Air Pollutants
              </h2>
              <p className="text-cyan-100/70 text-lg max-w-2xl mx-auto">
                Understanding the invisible threats in our air and their impact on health
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {pollutants.map((pollutant, idx) => (
                <motion.div
                  key={pollutant.name}
                  className="group relative cursor-pointer"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => setSelectedPollutant(selectedPollutant === pollutant.name ? null : pollutant.name)}
                >
                  {/* Card */}
                  <div className="relative h-full bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-cyan-500/20 group-hover:border-white/40">
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${pollutant.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    
                    {/* Severity Badge */}
                    <div className="absolute top-4 right-4">
                      <div className={`bg-gradient-to-r ${pollutant.color} rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg`}>
                        {pollutant.severity}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon & Name */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-16 h-16 bg-gradient-to-br ${pollutant.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          {pollutant.icon}
                        </div>
                        <h3 className="text-3xl font-bold text-white">{pollutant.name}</h3>
                      </div>

                      {/* Description */}
                      <p className="text-cyan-100/80 mb-6 leading-relaxed">
                        {pollutant.description}
                      </p>

                      {/* Health Effects */}
                      <div className="bg-red-500/10 backdrop-blur-sm rounded-2xl p-4 border border-red-500/20 mb-4">
                        <div className="flex items-start gap-2">
                          <span className="text-red-400 text-xl">⚠️</span>
                          <div>
                            <p className="text-xs text-red-300/80 font-semibold mb-1">Health Effects</p>
                            <p className="text-sm text-red-200/90">{pollutant.effects}</p>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Sources Section */}
                      <motion.div
                        initial={false}
                        animate={{
                          height: selectedPollutant === pollutant.name ? 'auto' : 0,
                          opacity: selectedPollutant === pollutant.name ? 1 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-cyan-500/10 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/20 mt-4">
                          <div className="flex items-start gap-2">
                            <span className="text-cyan-400 text-xl">ℹ️</span>
                            <div>
                              <p className="text-xs text-cyan-300/80 font-semibold mb-1">Common Sources</p>
                              <p className="text-sm text-cyan-200/90">{pollutant.sources}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Expand Indicator */}
                      <div className="mt-4 flex items-center justify-center text-cyan-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Click for {selectedPollutant === pollutant.name ? 'less' : 'more'}</span>
                        <motion.span
                          animate={{ rotate: selectedPollutant === pollutant.name ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="ml-1"
                        >
                          ▼
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Advanced Technology
              </h2>
              <p className="text-cyan-100/70 text-lg max-w-3xl mx-auto">
                Models powered by robust ML pipelines, combined with live sensor fusion and weather-aware features
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: '🤖',
                  title: 'Machine Learning',
                  desc: 'Predicts AQI using historical and environmental features with 95% accuracy.',
                  gradient: 'from-cyan-500/20 to-blue-500/20',
                  iconGradient: 'from-cyan-400 to-blue-500'
                },
                {
                  icon: '📡',
                  title: 'Real-time Data',
                  desc: 'Aggregates satellite and ground station inputs for comprehensive coverage.',
                  gradient: 'from-purple-500/20 to-pink-500/20',
                  iconGradient: 'from-purple-400 to-pink-500'
                },
                {
                  icon: '🌍',
                  title: 'Global Coverage',
                  desc: 'Localized forecasts for 100+ cities worldwide with continuous monitoring.',
                  gradient: 'from-teal-500/20 to-green-500/20',
                  iconGradient: 'from-teal-400 to-green-500'
                }
              ].map((tech, idx) => (
                <motion.div
                  key={tech.title}
                  className="group relative"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -10, scale: 1.03 }}
                >
                  <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-cyan-500/20 group-hover:border-white/30">
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${tech.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    
                    {/* Content */}
                    <div className="relative z-10 text-center">
                      {/* Icon */}
                      <div className={`w-20 h-20 bg-gradient-to-br ${tech.iconGradient} rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                        {tech.icon}
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {tech.title}
                      </h3>
                      
                      <p className="text-cyan-100/80 leading-relaxed">
                        {tech.desc}
                      </p>

                      {/* Progress Bar */}
                      <div className="mt-6 bg-white/10 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${tech.iconGradient} rounded-full`}
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: idx * 0.2 }}
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-12 md:p-16 border border-white/30 shadow-2xl overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 animate-gradient-x"></div>
                
                {/* Content */}
                <div className="relative z-10 text-center">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Join Our Mission
                  </h2>
                  <p className="text-xl text-cyan-100/80 mb-8 max-w-2xl mx-auto">
                    Help us create a healthier future by monitoring and improving air quality together
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-white hover:bg-cyan-50 text-slate-900 font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-xl hover:scale-105">
                      Get Started
                    </button>
                    <button className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white font-semibold py-4 px-10 rounded-2xl text-lg transition-all duration-300 shadow-xl hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer Spacer */}
        <div className="h-16"></div>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient-x {
          animation: gradient-x 15s ease infinite;
          background-size: 200% 200%;
        }
      `}</style>
    </div>
  );
};

export default About;

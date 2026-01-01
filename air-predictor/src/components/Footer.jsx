import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiTrendingUp, FiBarChart2, FiHeart, FiInfo, FiMail, FiBook, FiSettings, FiLock, FiFileText, FiFile, FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { IoCloudOutline } from 'react-icons/io5';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Current AQI', path: '/current', icon: FiMapPin },
        { name: 'Predictions', path: '/prediction', icon: FiTrendingUp },
        { name: 'Statistics', path: '/statistics', icon: FiBarChart2 },
        { name: 'Insights', path: '/insights', icon: FiHeart }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'About Us', path: '/about', icon: FiInfo },
        { name: 'Contact', path: '/contact', icon: FiMail },
        { name: 'Documentation', path: '#', icon: FiBook },
        { name: 'API', path: '#', icon: FiSettings }
      ]
    },
   {
  title: 'Legal',
  links: [
    { name: 'Privacy Policy', path: '#', icon: FiLock },
    { name: 'Terms of Service', path: '#', icon: FiFileText },
    { name: 'Cookie Policy', path: '#', icon: FiFile },  // ✅ Changed from FiCookie to FiFile
    { name: 'License', path: '#', icon: FiFile }
  ]
}

  ];

  const socialLinks = [
    { icon: FaXTwitter, label: 'Twitter', url: '#', color: 'hover:text-blue-400' },
    { icon: FiGithub, label: 'GitHub', url: '#', color: 'hover:text-cyan-400' },
    { icon: FiLinkedin, label: 'LinkedIn', url: '#', color: 'hover:text-blue-500' },
    { icon: FiFacebook, label: 'Facebook', url: '#', color: 'hover:text-blue-600' }
  ];

  const stats = [
    { value: '100+', label: 'Cities Monitored', icon: '🌍', gradient: 'from-cyan-400 to-blue-400' },
    { value: '95%', label: 'AI Accuracy', icon: '🎯', gradient: 'from-purple-400 to-pink-400' },
    { value: '24/7', label: 'Live Updates', icon: '⚡', gradient: 'from-green-400 to-teal-400' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="relative bg-gradient-to-t from-slate-950 via-slate-900 to-slate-900 border-t border-white/10">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -bottom-40 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-20 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16 md:py-20">
          {/* Top Section */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Brand Section */}
            <motion.div className="col-span-1" variants={itemVariants}>
              <Link to="/" className="flex items-center gap-3 mb-6 group">
                <motion.div className="relative">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl"
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(6, 182, 212, 0.3)',
                        '0 0 30px rgba(6, 182, 212, 0.5)',
                        '0 0 20px rgba(6, 182, 212, 0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <IoCloudOutline className="text-white text-2xl" />
                  </motion.div>
                  
                  <motion.div
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-900 shadow-lg shadow-green-500/50"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>

                <div>
                  <h3 className="text-xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    AirPredict
                  </h3>
                  <p className="text-[10px] font-bold text-cyan-300/70 tracking-widest">
                    LIVE MONITORING
                  </p>
                </div>
              </Link>

              <p className="text-sm text-cyan-100/70 leading-relaxed mb-6">
                Predicting and analyzing air quality for a healthier tomorrow. Real-time monitoring powered by AI.
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social, idx) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={idx}
                      href={social.url}
                      className={`w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center transition-all duration-300 ${social.color} hover:border-white/40 hover:shadow-lg`}
                      whileHover={{ scale: 1.15, y: -3, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                      whileTap={{ scale: 0.9 }}
                      title={social.label}
                    >
                      <IconComponent className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Footer Sections */}
            {footerSections.map((section, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="space-y-4"
              >
                <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <motion.li
                        key={link.name}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Link
                          to={link.path}
                          className="text-sm text-cyan-100/70 hover:text-cyan-300 transition-all duration-300 flex items-center gap-2 group"
                        >
                          <IconComponent className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                          {link.name}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent my-12"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />

          {/* Stats Section */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/15 hover:border-white/30 transition-all duration-300 group overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <div className="relative z-10 flex items-center gap-4">
                  <motion.div
                    className="text-5xl group-hover:scale-110 transition-transform"
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {stat.icon}
                  </motion.div>
                  <div>
                    <motion.div
                      className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient}`}
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15, type: 'spring' }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-xs text-cyan-200/70 font-semibold mt-1">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            className="relative bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-md rounded-2xl border border-white/10 p-8 overflow-hidden"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <motion.p
                className="text-sm text-cyan-100/70 text-center md:text-left"
                variants={itemVariants}
              >
                © {currentYear} <span className="font-bold text-white">AirPredict</span>. All rights reserved. Made with{' '}
                <motion.span
                  className="text-red-400 inline-block"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ❤️
                </motion.span>{' '}
                for a healthier world.
              </motion.p>

              <Link to="/current">
                <motion.button
                  className="relative bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-8 rounded-xl text-sm transition-all shadow-xl shadow-cyan-500/30 whitespace-nowrap overflow-hidden"
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                  <span className="relative z-10">Start Monitoring →</span>
                </motion.button>
              </Link>

              <motion.div
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10"
                variants={itemVariants}
                whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
              >
                <div className="text-xs text-cyan-200/70 font-medium">Version</div>
                <div className="text-sm font-bold text-cyan-400">1.0</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Accent Line */}
        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 md:w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none"
          animate={{ 
            opacity: [0.3, 0.7, 0.3],
            scaleX: [0.8, 1, 0.8]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    </footer>
  );
};

export default Footer;

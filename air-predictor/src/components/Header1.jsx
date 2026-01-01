import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiMapPin, FiTrendingUp, FiBarChart2, FiHeart, FiInfo, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { IoCloudOutline } from 'react-icons/io5';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/current', label: 'Current', icon: FiMapPin },
    { path: '/prediction', label: 'Predict', icon: FiTrendingUp },
    { path: '/statistics', label: 'Statistics', icon: FiBarChart2 },
    { path: '/insights', label: 'Health Tips', icon: FiHeart },
    { path: '/about', label: 'About', icon: FiInfo },
    { path: '/contact', label: 'Contact', icon: FiMail }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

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
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* Enhanced Header with better styling */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-cyan-500/10'
            : 'bg-slate-900/90 backdrop-blur-xl border-b border-white/5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Enhanced Logo Section - Option 1 Design */}
            <Link to="/" className="flex items-center gap-3 group relative z-20">
              {/* Animated Icon with Live Badge */}
              <motion.div className="relative">
                <motion.div
                  className="w-11 md:w-12 h-11 md:h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl"
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(6, 182, 212, 0.4)',
                      '0 0 30px rgba(6, 182, 212, 0.6)',
                      '0 0 20px rgba(6, 182, 212, 0.4)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <IoCloudOutline className="text-white text-xl md:text-2xl" />
                </motion.div>
                
                {/* Live Indicator Badge */}
                <motion.div
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-900 shadow-lg shadow-green-500/50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.div>

              {/* Enhanced Text */}
              <div className="hidden sm:flex flex-col">
                <motion.span
                  className="text-xl md:text-2xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight"
                  animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% auto' }}
                >
                  AirPredict
                </motion.span>
                <span className="text-[10px] md:text-xs font-bold text-cyan-300/80 tracking-widest">
                  LIVE MONITORING
                </span>
              </div>
            </Link>

            {/* Enhanced Desktop Navigation */}
            <motion.nav
              className="hidden lg:flex items-center gap-1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.div
                      className={`relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group cursor-pointer flex items-center gap-2 ${
                        isActive(item.path)
                          ? 'text-white'
                          : 'text-cyan-200/80 hover:text-cyan-300'
                      }`}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Active Indicator with glow */}
                      {isActive(item.path) && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-400/40 shadow-lg shadow-cyan-500/20"
                          layoutId="activeNav"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}

                      {/* Hover Background with glow */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                          isActive(item.path) ? 'opacity-100' : ''
                        }`}
                      />

                      {/* Content with icon animation */}
                      <span className="relative z-10 flex items-center gap-2">
                        <motion.div
                          animate={isActive(item.path) ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <IconComponent className="text-base md:text-lg" />
                        </motion.div>
                        {item.label}
                      </span>
                    </motion.div>
                  </Link>
                );
              })}
            </motion.nav>

            {/* Enhanced Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Enhanced CTA Button */}
              <Link to="/current" className="hidden sm:block">
                <motion.button
                  className="relative bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-2.5 px-7 rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/30 flex items-center gap-2 overflow-hidden"
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                  <FiMapPin className="text-base relative z-10" />
                  <span className="relative z-10">Check AQI</span>
                </motion.button>
              </Link>

              {/* Enhanced Mobile Menu Toggle */}
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all shadow-lg"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <motion.div
                  animate={isMenuOpen ? { rotate: 180 } : { rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <FiX className="w-5 h-5" />
                  ) : (
                    <FiMenu className="w-5 h-5" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              className="fixed inset-x-0 top-16 md:top-20 bottom-0 z-40 lg:hidden bg-gradient-to-b from-slate-900 via-slate-900/98 to-slate-900/95 backdrop-blur-2xl border-b border-white/10 overflow-y-auto"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="container mx-auto px-4 py-8 space-y-3 pb-20"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {navItems.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <motion.div
                        className={`relative px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group flex items-center gap-3 ${
                          isActive(item.path)
                            ? 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-white border border-cyan-400/50 shadow-lg shadow-cyan-500/20'
                            : 'bg-white/5 text-cyan-200/80 border border-white/10 hover:bg-white/10 hover:text-cyan-300'
                        }`}
                        variants={itemVariants}
                        whileHover={{ x: 10, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <IconComponent className="text-xl flex-shrink-0" />
                        <span className="flex-1">{item.label}</span>

                        {/* Active Arrow */}
                        {isActive(item.path) && (
                          <motion.div
                            className="text-cyan-400 text-lg"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                          >
                            →
                          </motion.div>
                        )}
                      </motion.div>
                    </Link>
                  );
                })}

                {/* Enhanced Mobile CTA */}
                <motion.div
                  className="pt-6 border-t border-white/10 mt-6"
                  variants={itemVariants}
                >
                  <Link to="/current" onClick={() => setIsMenuOpen(false)}>
                    <motion.div
                      className="relative bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-6 rounded-2xl text-center transition-all flex items-center justify-center gap-2 overflow-hidden shadow-xl shadow-cyan-500/30"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      />
                      <FiMapPin className="text-lg relative z-10" />
                      <span className="relative z-10">Check AQI Now</span>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default Header;

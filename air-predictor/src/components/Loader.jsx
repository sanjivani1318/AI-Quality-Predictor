import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ variant = 'default', size = 'medium', fullScreen = false }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 flex justify-center items-center bg-slate-900/40 backdrop-blur-sm z-50'
    : 'flex justify-center items-center py-8';

  // Variant 1: Spinning Ring (Default)
  const SpinningRing = () => (
    <motion.div
      className={`${sizeClasses[size]} rounded-full border-3 border-white/20 border-t-cyan-400 border-r-blue-400`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  );

  // Variant 2: Pulsing Dots
  const PulsingDots = () => {
    const dotVariants = {
      hidden: { opacity: 0.3, scale: 0.8 },
      visible: { opacity: 1, scale: 1 }
    };

    return (
      <div className="flex gap-2 items-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            variants={dotVariants}
            animate="visible"
            initial="hidden"
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2
            }}
          />
        ))}
      </div>
    );
  };

  // Variant 3: Bouncing Balls
  const BouncingBalls = () => (
    <div className="flex gap-3 items-end h-12">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/50"
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.15
          }}
        />
      ))}
    </div>
  );

  // Variant 4: Gradient Spinner
  const GradientSpinner = () => (
    <div className="relative w-12 h-12">
      <motion.div
        className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 border-r-blue-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-2 rounded-full border-4 border-transparent border-b-purple-400 border-l-pink-500"
        animate={{ rotate: -360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-cyan-400 text-lg"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      >
        ⚙️
      </motion.div>
    </div>
  );

  // Variant 5: Expanding Ring
  const ExpandingRing = () => (
    <motion.div
      className="flex items-center justify-center"
      animate={{ scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative w-12 h-12">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-cyan-400"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="absolute inset-2 rounded-full border-2 border-blue-500 flex items-center justify-center text-cyan-400">
          🌍
        </div>
      </div>
    </motion.div>
  );

  // Variant 6: Glassmorphic Loader
  const GlassmorphicLoader = () => (
    <div className="relative">
      <motion.div
        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-white/20 flex items-center justify-center"
        animate={{
          boxShadow: [
            '0 0 0 0px rgba(6, 182, 212, 0.7)',
            '0 0 0 20px rgba(6, 182, 212, 0)',
          ],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <motion.span
          className="text-lg"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          🌬️
        </motion.span>
      </motion.div>
    </div>
  );

  // Variant 7: Wave Loader
  const WaveLoader = () => (
    <div className="flex gap-1 items-end h-12">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-cyan-400 to-blue-500"
          animate={{ height: ['20px', '40px', '20px'] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1
          }}
        />
      ))}
    </div>
  );

  // Variant 8: Progress Arc
  const ProgressArc = () => (
    <motion.div
      className="w-12 h-12 rounded-full border-4 border-white/10 border-t-cyan-400 border-r-blue-500 border-b-purple-400"
      animate={{
        rotate: 360,
        borderRadius: ['50%', '40%', '50%']
      }}
      transition={{
        rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
        borderRadius: { duration: 2, repeat: Infinity }
      }}
    />
  );

  // Render the appropriate loader variant
  const renderLoader = () => {
    switch (variant) {
      case 'pulsing':
        return <PulsingDots />;
      case 'bouncing':
        return <BouncingBalls />;
      case 'gradient':
        return <GradientSpinner />;
      case 'expanding':
        return <ExpandingRing />;
      case 'glassmorphic':
        return <GlassmorphicLoader />;
      case 'wave':
        return <WaveLoader />;
      case 'arc':
        return <ProgressArc />;
      default:
        return <SpinningRing />;
    }
  };

  return (
    <motion.div
      className={containerClasses}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col items-center gap-4">
        {renderLoader()}
        {fullScreen && (
          <motion.div
            className="text-center mt-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <p className="text-cyan-300 font-semibold">Loading...</p>
            <p className="text-cyan-200/60 text-sm mt-1">
              Analyzing air quality data
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Loader;

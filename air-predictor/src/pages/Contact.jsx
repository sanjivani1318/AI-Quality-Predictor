import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Hide success message after 4 seconds
      setTimeout(() => setSubmitSuccess(false), 4000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      details: 'contact@airpredict.com',
      gradient: 'from-cyan-500/20 to-blue-500/20',
      iconGradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: '🌐',
      title: 'Website',
      details: 'www.airpredict.com',
      gradient: 'from-purple-500/20 to-pink-500/20',
      iconGradient: 'from-purple-400 to-pink-500'
    },
    {
      icon: '🏢',
      title: 'Office',
      details: '123 Tech Park, Innovation City',
      gradient: 'from-teal-500/20 to-green-500/20',
      iconGradient: 'from-teal-400 to-green-500'
    }
  ];

  const socialLinks = [
    { icon: '𝕏', label: 'Twitter', href: '#' },
    { icon: '💻', label: 'GitHub', href: '#' },
    { icon: '💼', label: 'LinkedIn', href: '#' },
    { icon: '📘', label: 'Facebook', href: '#' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header Section */}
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
                  Let's Connect
                </span>
              </div>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Get In Touch
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-cyan-100/80 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Have questions or feedback? We'd love to hear from you. Reach out anytime, and our team will get back to you shortly.
            </motion.p>
          </div>
        </motion.section>

        {/* Main Content Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Form - Spans 2 columns on large screens */}
              <motion.div
                className="lg:col-span-2"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20 shadow-2xl overflow-hidden">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                      <span className="text-4xl">✉️</span>
                      Send us a Message
                    </h2>
                    <p className="text-cyan-200/70 mb-8">Fill out the form below and we'll respond as soon as possible</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name and Email Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name Field */}
                        <div>
                          <motion.label
                            className="block text-sm font-semibold text-cyan-300 mb-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                          >
                            Full Name <span className="text-red-400">*</span>
                          </motion.label>
                          <motion.div
                            className="relative"
                            whileFocus={{ scale: 1.02 }}
                            onFocus={() => setFocusedField('name')}
                            onBlur={() => setFocusedField(null)}
                          >
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              placeholder="Your full name"
                              className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                            />
                            <motion.div
                              className="absolute inset-0 rounded-2xl pointer-events-none"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: focusedField === 'name' ? 1 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur"></div>
                            </motion.div>
                          </motion.div>
                        </div>

                        {/* Email Field */}
                        <div>
                          <motion.label
                            className="block text-sm font-semibold text-cyan-300 mb-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            Email Address <span className="text-red-400">*</span>
                          </motion.label>
                          <motion.div
                            className="relative"
                            whileFocus={{ scale: 1.02 }}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                          >
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              placeholder="your.email@example.com"
                              className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                            />
                            <motion.div
                              className="absolute inset-0 rounded-2xl pointer-events-none"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: focusedField === 'email' ? 1 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur"></div>
                            </motion.div>
                          </motion.div>
                        </div>
                      </div>

                      {/* Subject Field */}
                      <div>
                        <motion.label
                          className="block text-sm font-semibold text-cyan-300 mb-3"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          Subject <span className="text-red-400">*</span>
                        </motion.label>
                        <motion.div
                          className="relative"
                          whileFocus={{ scale: 1.02 }}
                          onFocus={() => setFocusedField('subject')}
                          onBlur={() => setFocusedField(null)}
                        >
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            placeholder="What is this regarding?"
                            className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl"
                          />
                          <motion.div
                            className="absolute inset-0 rounded-2xl pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: focusedField === 'subject' ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur"></div>
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Message Field */}
                      <div>
                        <motion.label
                          className="block text-sm font-semibold text-cyan-300 mb-3"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          Message <span className="text-red-400">*</span>
                        </motion.label>
                        <motion.div
                          className="relative"
                          whileFocus={{ scale: 1.02 }}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                        >
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows="6"
                            placeholder="Tell us more about your inquiry..."
                            className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/60 focus:bg-white/20 transition-all duration-300 shadow-xl resize-none"
                          />
                          <motion.div
                            className="absolute inset-0 rounded-2xl pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: focusedField === 'message' ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur"></div>
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="group w-full relative bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 disabled:opacity-75 disabled:cursor-not-allowed"
                        whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      >
                        <motion.div
                          className="flex items-center justify-center gap-2"
                          animate={isSubmitting ? { opacity: [1, 0.5, 1] } : {}}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          {isSubmitting ? (
                            <>
                              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>⚙️</motion.span>
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Message</span>
                              <motion.span
                                className="group-hover:translate-x-1 transition-transform"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                →
                              </motion.span>
                            </>
                          )}
                        </motion.div>
                      </motion.button>
                    </form>
                  </div>
                </div>
              </motion.div>

              {/* Sidebar - Contact Info & Social */}
              <motion.div
                className="lg:col-span-1 space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                {/* Contact Info Cards */}
                {contactInfo.map((info, idx) => (
                  <motion.div
                    key={idx}
                    className="group relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className={`relative h-full bg-gradient-to-br ${info.gradient} backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-cyan-500/20 group-hover:border-white/40`}>
                      {/* Icon Container */}
                      <div className={`w-14 h-14 bg-gradient-to-br ${info.iconGradient} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        {info.icon}
                      </div>

                      {/* Content */}
                      <h3 className="text-white font-bold text-lg mb-1">
                        {info.title}
                      </h3>
                      <p className="text-cyan-100/80 text-sm leading-relaxed">
                        {info.details}
                      </p>

                      {/* Hover Arrow */}
                      <motion.div
                        className="absolute top-6 right-6 text-cyan-400 text-xl opacity-0 group-hover:opacity-100 transition-opacity"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        →
                      </motion.div>
                    </div>
                  </motion.div>
                ))}

                {/* Social Links Card */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="relative bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden">
                    {/* Decorative Element */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl"></div>

                    <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                      <span className="text-2xl">🌐</span>
                      Follow Us
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      {socialLinks.map((social, idx) => (
                        <motion.a
                          key={idx}
                          href={social.href}
                          className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex flex-col items-center justify-center hover:bg-white/20 transition-all duration-300 shadow-lg"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <span className="text-2xl mb-1 group-hover:scale-125 transition-transform">
                            {social.icon}
                          </span>
                          <span className="text-xs text-cyan-300 font-semibold">
                            {social.label}
                          </span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Response Time Card */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="relative bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden">
                    {/* Pulse Effect */}
                    <motion.div
                      className="absolute top-2 right-2 w-3 h-3 bg-cyan-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    ></motion.div>

                    <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                      <span className="text-2xl">⏱️</span>
                      Response Time
                    </h3>
                    <p className="text-cyan-100/80 text-sm mb-3">
                      We typically respond within
                    </p>
                    <div className="text-2xl font-bold text-cyan-400">
                      24 Hours
                    </div>
                    <p className="text-cyan-200/60 text-xs mt-2">
                      During business hours
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Success Message */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              className="fixed bottom-8 right-8 z-50"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 shadow-2xl backdrop-blur-xl border border-green-300/50 max-w-sm">
                <div className="flex items-center gap-3">
                  <motion.span
                    className="text-3xl"
                    animate={{ scale: [0.8, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    ✓
                  </motion.span>
                  <div>
                    <h3 className="text-white font-bold text-lg">Message Sent!</h3>
                    <p className="text-green-100 text-sm">Thank you for reaching out. We'll get back to you soon.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Contact;

'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaPlay } from 'react-icons/fa'

export default function Hero({ onVideoClick }) {
  const stats = [
    { number: '500+', label: 'High-Performers' },
    { number: '10K+', label: 'Training Hours' },
    { number: '4.9/5', label: 'Rating' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
        
        {/* Background Image */}
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=2400"
            alt="Focus Background"
            fill
            className="object-cover opacity-30"
            priority
          />
        </motion.div>

        {/* Animated Grid */}
        <div className="absolute inset-0 grid-bg opacity-20 z-10" />
        
        {/* Glow Effects */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-6"
        >
          <div className="glass-gold px-6 py-2 inline-flex items-center space-x-2">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="font-inter text-gold text-xs sm:text-sm uppercase tracking-widest">
              Science-Based Mental Training
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-bebas text-4xl sm:text-6xl lg:text-8xl text-white leading-[0.9] mb-6 tracking-wider"
        >
          MEDITATION ISN'T JUST <br />
          <span className="inline-block mt-2">FOR PEACE.</span> <br />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-gold inline-block mt-2"
          >
            IT'S FOR POWER.
          </motion.span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-inter text-base sm:text-lg lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed px-4"
        >
          The science-based mental training system for{' '}
          <span className="text-white font-semibold">coders, creators, and high-performers.</span>
          <br className="hidden sm:block" />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-gold font-bold"
          >
            Stop overthinking. Start executing.
          </motion.span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)',
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gold text-black font-bebas text-xl sm:text-2xl px-10 sm:px-12 py-4 sm:py-5 tracking-widest hover:bg-white transition-all duration-300 w-full sm:w-auto relative overflow-hidden group"
          >
            <span className="relative z-10">JOIN THE FORGE</span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onVideoClick}
            className="border-2 border-gold text-gold font-bebas text-xl sm:text-2xl px-10 sm:px-12 py-4 sm:py-5 tracking-widest hover:bg-gold hover:text-black transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-3"
          >
            <FaPlay className="text-sm" />
            <span>WATCH DEMO</span>
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + index * 0.1, type: 'spring' }}
              className="text-center"
            >
              <div className="font-bebas text-3xl sm:text-4xl text-gold mb-1">
                {stat.number}
              </div>
              <div className="font-inter text-xs sm:text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-inter text-gold text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1 h-3 bg-gold rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
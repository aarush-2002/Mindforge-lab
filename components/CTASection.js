'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-black via-dark-gray to-black relative overflow-hidden">
      {/* Dramatic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gold/5 to-black" />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-96 bg-gold/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Main CTA Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          {/* Pre-headline */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block glass-gold px-8 py-3 mb-8"
          >
            <span className="font-inter text-gold text-sm uppercase tracking-widest font-bold">
              ⚡ Limited Time: 50% Off All Plans
            </span>
          </motion.div>

          {/* Headline */}
          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-8xl text-white mb-6 tracking-wider leading-none">
            STOP READING. <br />
            <span className="text-gold">START FORGING.</span>
          </h2>

          {/* Subheadline */}
          <p className="font-inter text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            You've read this far. That means you know something needs to change. 
            <span className="text-white font-bold block mt-2">
              The question is: will you do something about it?
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 0 40px rgba(212, 175, 55, 0.7)',
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold text-black font-bebas text-2xl px-14 py-6 tracking-widest hover:bg-white transition-all duration-300 w-full sm:w-auto relative overflow-hidden group pulse-gold"
            >
              <span className="relative z-10">JOIN THE FORGE NOW</span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>

          {/* Trust Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6 text-gray-400"
          >
            <div className="flex items-center gap-2">
              <span className="text-gold text-xl">✓</span>
              <span className="font-inter text-sm">30-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gold text-xl">✓</span>
              <span className="font-inter text-sm">Instant Access</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gold text-xl">✓</span>
              <span className="font-inter text-sm">Lifetime Updates</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Urgency Timer (Visual Only) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 glass-dark p-6 sm:p-8 border border-gold/30 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-3xl">⏰</span>
            <span 
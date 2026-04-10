'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'

const features = [
  {
    title: 'NEURAL REWIRING',
    description: 'Scientifically designed exercises that physically change your brain structure for peak performance.',
    icon: '🧠',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200',
  },
  {
    title: 'FOCUS PROTOCOLS',
    description: 'Military-grade concentration techniques used by elite operators and top performers worldwide.',
    icon: '🎯',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200',
  },
  {
    title: 'DISCIPLINE ARCHITECTURE',
    description: 'Build unbreakable habits and mental resilience through progressive resistance training for your mind.',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200',
  },
  {
    title: 'PERFORMANCE TRACKING',
    description: 'Data-driven insights and analytics to measure your mental growth and optimize your training.',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden glass-dark cursor-pointer"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={feature.image}
          alt={feature.title}
          fill
          className="object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 sm:p-10 h-full flex flex-col">
        {/* Icon */}
        <motion.div
          animate={isHovered ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
          className="text-6xl mb-6 filter drop-shadow-lg"
        >
          {feature.icon}
        </motion.div>

        {/* Title */}
        <h3 className="font-bebas text-3xl sm:text-4xl text-white mb-4 tracking-wider">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="font-inter text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors flex-grow">
          {feature.description}
        </p>

        {/* Learn More Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          className="mt-6 flex items-center space-x-2 text-gold"
        >
          <span className="font-inter text-sm uppercase tracking-wider">Learn More</span>
          <motion.span
            animate={isHovered ? { x: 5 } : { x: 0 }}
            transition={{ duration: 0.3 }}
          >
            →
          </motion.span>
        </motion.div>

        {/* Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={isHovered ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 h-1 bg-gold"
        />
      </div>
    </motion.div>
  )
}

export default function ProductShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-black to-dark-gray relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 grid-bg" />
      </div>

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 left-0 w-full h-96 bg-gold/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block glass-gold px-6 py-2 mb-6"
          >
            <span className="font-inter text-gold text-xs uppercase tracking-widest">
              What You Get Inside
            </span>
          </motion.div>

          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-wider">
            FORGE YOUR <span className="text-gold">MENTAL EDGE</span>
          </h2>
          <p className="font-inter text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Four core pillars designed to transform your mind from scattered to surgical.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '30+', label: 'Training Modules' },
            { number: '5-15', label: 'Min Per Day' },
            { number: '100%', label: 'Science-Backed' },
            { number: '24/7', label: 'Access' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ delay: 1 + index * 0.1, type: 'spring' }}
              className="text-center glass-dark p-6"
            >
              <div className="font-bebas text-4xl sm:text-5xl text-gold mb-2">
                {stat.number}
              </div>
              <div className="font-inter text-xs sm:text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
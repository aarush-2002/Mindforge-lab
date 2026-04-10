'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const problems = [
  {
    title: 'BRAIN FOG',
    description: 'Your mind is scattered. You start 10 things and finish none. Clarity is a luxury you can\'t afford.',
    icon: '🌫️',
    stat: '73%',
    statLabel: 'suffer daily',
  },
  {
    title: 'DOPAMINE ADDICTION',
    description: 'Instant gratification has hijacked your focus. You\'re stuck in an endless scroll, chasing hits instead of goals.',
    icon: '📱',
    stat: '89%',
    statLabel: 'admit addiction',
  },
  {
    title: 'WEAK DISCIPLINE',
    description: 'You know what to do, but you don\'t do it. Motivation fades. Your mental fortress has cracks.',
    icon: '⚡',
    stat: '91%',
    statLabel: 'lack consistency',
  },
]

function ProblemCard({ problem, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="glass-dark p-8 sm:p-10 group cursor-pointer relative overflow-hidden"
    >
      {/* Hover Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/0 group-hover:from-gold/10 group-hover:to-transparent transition-all duration-500"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="text-6xl mb-6 filter grayscale group-hover:grayscale-0 transition-all duration-300"
        >
          {problem.icon}
        </motion.div>

        {/* Stat Badge */}
        <div className="inline-block glass-gold px-4 py-2 mb-4">
          <span className="font-bebas text-2xl text-gold">{problem.stat}</span>
          <span className="font-inter text-xs text-gold/80 ml-2 uppercase">{problem.statLabel}</span>
        </div>

        {/* Title */}
        <h3 className="font-bebas text-3xl sm:text-4xl text-gold mb-4 tracking-wider">
          {problem.title}
        </h3>

        {/* Description */}
        <p className="font-inter text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
          {problem.description}
        </p>

        {/* Bottom accent line */}
        <motion.div
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.3 }}
          className="h-0.5 bg-gold mt-6"
        />
      </div>

      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-gold/20 group-hover:border-gold/50 transition-colors" />
    </motion.div>
  )
}

export default function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="problems" ref={ref} className="py-20 sm:py-32 bg-black relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-bg" />
      </div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl"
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
              The Truth Nobody Talks About
            </span>
          </motion.div>

          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-wider">
            THE <span className="text-gold">ENEMIES</span> YOU FACE
          </h2>
          <p className="font-inter text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            These are the mental blocks keeping you from your potential. 
            <span className="text-white font-semibold block mt-2">It's time to eliminate them.</span>
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <ProblemCard key={index} problem={problem} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center"
        >
          <p className="font-oswald text-2xl text-white uppercase tracking-wider mb-6">
            Ready to fight back?
          </p>
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block border-2 border-gold text-gold font-bebas text-xl px-10 py-4 tracking-widest hover:bg-gold hover:text-black transition-all duration-300"
          >
            SEE THE SOLUTION
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
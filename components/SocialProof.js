'use client'

import { motion } from 'framer-motion'

export default function SocialProof() {
  const testimonials = [
    { icon: '⚡', text: 'Trusted by 500+ High-Performers' },
    { icon: '🎯', text: '10,000+ Hours of Mental Training Delivered' },
    { icon: '⭐', text: '4.9/5 Rating from Elite Creators' },
    { icon: '🏆', text: 'Featured in Top Performance Communities' },
    { icon: '🔥', text: 'Zero Fluff. Pure Results.' },
    { icon: '💎', text: 'Science-Backed Methodology' },
  ]

  // Duplicate for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  return (
    <div className="relative bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 py-6 overflow-hidden border-y border-gold/20">
      {/* Gradient Overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex space-x-12 pr-12"
        >
          {duplicatedTestimonials.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <motion.span
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
                className="text-2xl filter drop-shadow-lg"
              >
                {item.icon}
              </motion.span>
              <span className="font-oswald text-white uppercase tracking-wider text-sm sm:text-base font-medium">
                {item.text}
              </span>
              <span className="text-gold text-xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaCheck, FaCrown } from 'react-icons/fa'

const pricingTiers = [
  {
    name: 'STARTER PACK',
    subtitle: 'The Focus Reset',
    price: '₹499',
    originalPrice: '₹999',
    duration: '7-Day Plan',
    features: [
      '7 guided mental training sessions',
      'Focus fundamentals workbook (PDF)',
      'Dopamine detox blueprint',
      'Community access (Discord)',
      'Email support',
      'Mobile-friendly platform',
    ],
    notIncluded: [
      'Advanced techniques',
      'Habit tracking system',
      'Priority support',
    ],
    popular: false,
    cta: 'START NOW',
  },
  {
    name: 'DISCIPLINE SYSTEM',
    subtitle: '21-Day Mastery',
    price: '₹1,999',
    originalPrice: '₹4,999',
    duration: 'Most Popular',
    features: [
      'Everything in Starter Pack',
      '21-day progressive training program',
      'Advanced focus & flow techniques',
      'Habit tracking system',
      'Weekly accountability check-ins',
      'Notion productivity dashboard',
      'Priority support',
      'Lifetime access to course updates',
      'Exclusive community access',
    ],
    notIncluded: [],
    popular: true,
    cta: 'JOIN NOW',
  },
  {
    name: 'MIND MASTERY',
    subtitle: 'Full System + Coaching',
    price: '₹9,999',
    originalPrice: '₹19,999',
    duration: 'Complete Package',
    features: [
      'Everything in Discipline System',
      'Lifetime access to all content',
      'Premium Notion mastery tracker',
      'Monthly group coaching calls (Live)',
      '1-on-1 strategy session (60 min)',
      'Private Slack community',
      'Advanced mindset frameworks',
      'Personalized training roadmap',
      'VIP priority support',
      'Early access to new features',
      'Certificate of completion',
    ],
    notIncluded: [],
    popular: false,
    cta: 'GET MASTERY',
  },
]

function PricingCard({ tier, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative p-8 sm:p-10 ${
        tier.popular
          ? 'glass-dark border-2 border-gold md:scale-105 z-10'
          : 'glass-dark border border-white/10'
      }`}
    >
      {/* Popular Badge */}
      {tier.popular && (
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gold text-black font-bebas px-6 py-1.5 text-sm tracking-widest flex items-center gap-2"
        >
          <FaCrown className="text-xs" />
          MOST POPULAR
        </motion.div>
      )}

      {/* Glow Effect on Hover */}
      {tier.popular && (
        <motion.div
          animate={isHovered ? { opacity: 0.3 } : { opacity: 0 }}
          className="absolute inset-0 bg-gold blur-xl -z-10 transition-opacity duration-300"
        />
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Tier Name */}
        <h3 className="font-bebas text-3xl sm:text-4xl text-white mb-2 tracking-wider">
          {tier.name}
        </h3>
        <p className="font-inter text-gold text-sm mb-6">{tier.subtitle}</p>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-bebas text-5xl sm:text-6xl text-white">{tier.price}</span>
            <span className="font-inter text-gray-500 line-through text-lg">{tier.originalPrice}</span>
          </div>
          <p className="font-inter text-gold text-sm font-semibold uppercase tracking-wide">
            {tier.duration}
          </p>
        </div>

        {/* Discount Badge */}
        <div className="inline-block glass-gold px-3 py-1 mb-6">
          <span className="font-inter text-gold text-xs uppercase tracking-wider">
            Save {Math.round((1 - parseInt(tier.price.replace(/[^0-9]/g, '')) / parseInt(tier.originalPrice.replace(/[^0-9]/g, ''))) * 100)}%
          </span>
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-8">
          {tier.features.map((feature, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
              className="flex items-start space-x-3"
            >
              <FaCheck className="text-gold text-sm mt-1 flex-shrink-0" />
              <span className="font-inter text-gray-300 text-sm leading-relaxed">
                {feature}
              </span>
            </motion.li>
          ))}
          
          {tier.notIncluded.map((feature, idx) => (
            <motion.li
              key={`not-${idx}`}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.3 + (tier.features.length + idx) * 0.05 }}
              className="flex items-start space-x-3 opacity-40"
            >
              <span className="text-gray-600 text-sm mt-1">✕</span>
              <span className="font-inter text-gray-600 text-sm leading-relaxed line-through">
                {feature}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full font-bebas text-xl py-4 tracking-widest transition-all duration-300 relative overflow-hidden group ${
            tier.popular
              ? 'bg-gold text-black hover:bg-white'
              : 'border-2 border-gold text-gold hover:bg-gold hover:text-black'
          }`}
        >
          <span className="relative z-10">{tier.cta}</span>
          {tier.popular && (
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </motion.button>

        {/* Guarantee */}
        <p className="font-inter text-gray-500 text-xs text-center mt-4">
          30-Day Money-Back Guarantee
        </p>
      </div>

      {/* Corner Accent */}
      {tier.popular && (
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-gold" />
      )}
    </motion.div>
  )
}

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" ref={ref} className="py-20 sm:py-32 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-bg" />
      </div>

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
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl"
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
              Limited Time Offer - 50% Off
            </span>
          </motion.div>

          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-wider">
            CHOOSE YOUR <span className="text-gold">WEAPON</span>
          </h2>
          <p className="font-inter text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Every master chooses their path. Pick the training system that matches your ambition.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={index} tier={tier} index={index} />
          ))}
        </div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Money-Back Guarantee */}
          <div className="inline-block glass-dark px-8 py-4 border border-gold/30">
            <p className="font-oswald text-gold uppercase tracking-wider text-sm flex items-center gap-2 justify-center">
              <span className="text-xl">🛡️</span>
              30-Day Money-Back Guarantee
            </p>
            <p className="font-inter text-gray-400 text-xs mt-2">
              Not satisfied? Full refund. No questions asked.
            </p>
          </div>

          {/* Payment Icons */}
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-50">
            <span className="font-inter text-gray-600 text-xs uppercase">Secure Payment</span>
            <span className="text-2xl">💳</span>
            <span className="text-2xl">🔒</span>
            <span className="font-inter text-gray-600 text-xs">SSL Encrypted</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
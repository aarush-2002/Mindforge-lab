'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Senior Developer at Google',
    image: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    text: 'I went from scattered focus to deep work sessions. My productivity tripled. This isn\'t meditation - it\'s mental warfare.',
    result: '3x Productivity',
  },
  {
    name: 'Priya Sharma',
    role: 'Startup Founder',
    image: 'https://i.pravatar.cc/150?img=45',
    rating: 5,
    text: 'No fluff. No spiritual BS. Just pure science and results. I built my entire morning routine around this system.',
    result: 'Raised $2M',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Content Creator (500K)',
    image: 'https://i.pravatar.cc/150?img=33',
    rating: 5,
    text: 'The dopamine detox alone changed my life. I went from 2-hour TikTok binges to creating 10 videos per week.',
    result: '10 Videos/Week',
  },
  {
    name: 'Ananya Iyer',
    role: 'Product Manager',
    image: 'https://i.pravatar.cc/150?img=47',
    rating: 5,
    text: 'Finally, meditation that doesn\'t feel like sitting on a cushion pretending to be enlightened. This is tactical.',
    result: 'Promoted in 3 Months',
  },
  {
    name: 'Vikram Singh',
    role: 'Freelance Designer',
    image: 'https://i.pravatar.cc/150?img=51',
    rating: 5,
    text: 'I was skeptical. But the 21-day system literally rewired how I work. My client retention went from 30% to 90%.',
    result: '90% Retention',
  },
  {
    name: 'Kavya Reddy',
    role: 'Software Engineer',
    image: 'https://i.pravatar.cc/150?img=38',
    rating: 5,
    text: 'The habit tracking system is genius. I can actually see my mental gains like muscle growth. Addictive.',
    result: 'Debug Time -60%',
  },
]

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
      className="glass-dark p-8 relative group cursor-pointer"
    >
      {/* Quote Icon */}
      <FaQuoteLeft className="text-gold/20 text-4xl mb-4" />

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FaStar key={i} className="text-gold text-sm" />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="font-inter text-gray-300 leading-relaxed mb-6 group-hover:text-white transition-colors">
        "{testimonial.text}"
      </p>

      {/* Result Badge */}
      <div className="inline-block glass-gold px-4 py-2 mb-6">
        <span className="font-bebas text-gold text-sm tracking-wider">
          {testimonial.result}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 border-t border-white/10 pt-6">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="font-inter text-white font-semibold text-sm">
            {testimonial.name}
          </h4>
          <p className="font-inter text-gray-500 text-xs">
            {testimonial.role}
          </p>
        </div>
      </div>

      {/* Hover Border Effect */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold origin-left"
      />
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="testimonials" ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-dark-gray to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-bg" />
      </div>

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
              Real People. Real Results.
            </span>
          </motion.div>

          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-wider">
            THEY <span className="text-gold">FORGED</span> THEIR MINDS
          </h2>
          <p className="font-inter text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            These aren't paid actors. These are high-performers who stopped making excuses.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 glass-dark p-8"
        >
          {[
            { number: '500+', label: 'Success Stories' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '98%', label: 'Completion Rate' },
            { number: '10K+', label: 'Lives Changed' },
          ].map((stat, index) => (
            <div key={index} className="text-center border-r border-white/10 last:border-r-0">
              <div className="font-bebas text-4xl sm:text-5xl text-gold mb-2">
                {stat.number}
              </div>
              <div className="font-inter text-xs sm:text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
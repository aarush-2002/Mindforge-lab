'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { FaCheckCircle, FaCalendarAlt } from 'react-icons/fa'

export default function CoachingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const benefits = [
    {
      icon: '🎯',
      title: 'Personalized Roadmap',
      description: 'Custom mental training plan tailored to your goals and challenges',
    },
    {
      icon: '🔥',
      title: 'Direct Expert Access',
      description: 'Work directly with certified performance coaches',
    },
    {
      icon: '📊',
      title: 'Progress Analytics',
      description: 'Track your mental gains with data-driven insights',
    },
    {
      icon: '⚡',
      title: 'Accountability System',
      description: 'Weekly check-ins that actually work',
    },
  ]

  const coachingFeatures = [
    '60-minute deep-dive strategy session',
    'Personalized mental training roadmap',
    'Custom habit architecture plan',
    '4 weeks of follow-up support',
    'Unlimited email/Slack access',
    'Access to premium resources',
  ]

  return (
    <section id="coaching" ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-black via-dark-gray to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-bg" />
      </div>

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 
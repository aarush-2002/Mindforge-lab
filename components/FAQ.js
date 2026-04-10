'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'

const faqs = [
  {
    question: 'Is this actually meditation or just another productivity hack?',
    answer: 'It\'s both. We use neuroscience-backed meditation techniques specifically designed for high-performers. This isn\'t about sitting cross-legged and humming - it\'s about rewiring your brain for peak performance. Think Navy SEAL mental training meets Silicon Valley productivity.',
  },
  {
    question: 'How much time do I need per day?',
    answer: 'Just 5-15 minutes per day. We\'re not asking you to become a monk. The entire system is designed for busy professionals who need maximum results in minimum time. Most clients train during their morning coffee or right before deep work sessions.',
  },
  {
    question: 'What if I\'ve tried meditation before and hated it?',
    answer: 'Perfect. You\'re our ideal client. Traditional meditation apps are designed for relaxation. MindForge Lab is designed for execution. No soft music, no beach sounds, no "let go of your thoughts" nonsense. Just tactical mental training that works.',
  },
  {
    question: 'Do I get lifetime access or is this a subscription?',
    answer: 'One-time payment. Lifetime access. No recurring fees, no upsells. You pay once and own the content forever, including all future updates. We hate subscription fatigue as much as you do.',
  },
  {
    question: 'What makes this different from Headspace or Calm?',
    answer: 'Headspace is for people who want to "relax." MindForge Lab is for people who want to dominate. We focus on performance metrics, habit formation, and mental discipline - not peace and tranquility. Our clients are coders, founders, and creators, not yoga instructors.',
  },
  {
    question: 'Is there a money-back guarantee?',
    answer: 'Yes. 30 
'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import SocialProof from '@/components/SocialProof'
import ProblemSection from '@/components/ProblemSection'
import ProductShowcase from '@/components/ProductShowcase'
import PricingSection from '@/components/PricingSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import CoachingSection from '@/components/CoachingSection'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import ProgressBar from '@/components/ProgressBar'
import VideoModal from '@/components/VideoModal'

export default function Home() {
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden">
      {/* Progress Bar */}
      <ProgressBar />

      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Navigation onVideoClick={() => setShowVideoModal(true)} />
        <Hero onVideoClick={() => setShowVideoModal(true)} />
        <SocialProof />
        <ProblemSection />
        <ProductShowcase />
        <PricingSection />
        <TestimonialsSection />
        <CoachingSection />
        <FAQ />
        <CTASection />
        <Footer />
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <VideoModal onClose={() => setShowVideoModal(false)} />
      )}

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>
    </main>
  )
}
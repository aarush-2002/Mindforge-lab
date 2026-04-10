'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { FaTimes, FaPlay } from 'react-icons/fa'

export default function VideoModal({ onClose }) {
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      >
        {/* Close Button */}
        <motion.button
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ delay: 0.2 }}
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full bg-gold hover:bg-white transition-colors flex items-center justify-center group z-10"
        >
          <FaTimes className="text-black text-xl group-hover:rotate-90 transition-transform duration-300" />
        </motion.button>

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl glass-dark border-2 border-gold/30 overflow-hidden"
        >
          {/* Video Header */}
          <div className="bg-gradient-to-r from-black to-dark-gray p-6 border-b border-gold/20">
            <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wider mb-2">
              SEE MINDFORGE LAB IN ACTION
            </h3>
            <p className="font-inter text-gray-400 text-sm">
              Watch how our system transforms scattered minds into focused weapons.
            </p>
          </div>

          {/* Video Container */}
          <div className="relative bg-black">
            {/* Aspect Ratio Container */}
            <div className="video-container">
              {/* Replace with your actual video embed */}
              {/* YouTube Example: */}
              {/* <iframe
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1"
                title="MindForge Lab Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              /> */}

              {/* Placeholder Video (Replace with real video) */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black via-dark-gray to-black">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-24 h-24 rounded-full bg-gold/20 border-4 border-gold flex items-center justify-center mx-auto mb-6 cursor-pointer group"
                  >
                    <FaPlay className="text-gold text-3xl ml-2 group-hover:scale-110 transition-transform" />
                  </motion.div>
                  <h4 className="font-bebas text-3xl text-white mb-3 tracking-wider">
                    DEMO VIDEO
                  </h4>
                  <p className="font-inter text-gray-400 text-sm max-w-md mx-auto mb-6">
                    This is a placeholder. Replace the iframe above with your actual YouTube/Vimeo embed code.
                  </p>
                  <div className="glass-gold px-4 py-2 inline-block">
                    <span className="font-inter text-gold text-xs uppercase tracking-wider">
                      5 Minutes That Will Change Your Mind
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Footer */}
          <div className="bg-gradient-to-r from-dark-gray to-black p-6 border-t border-gold/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-inter text-gray-400 text-sm">
                Ready to start your transformation?
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-black font-bebas text-lg px-8 py-3 tracking-widest hover:bg-white transition-colors"
                onClick={onClose}
              >
                JOIN THE FORGE
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Ambient Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-gold/10 blur-3xl -z-10"
        />
      </motion.div>
    </AnimatePresence>
  )
}
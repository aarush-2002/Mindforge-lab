'use client'

import { motion } from 'framer-motion'
import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaDiscord } from 'react-icons/fa'

export default function Footer() {
  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'FAQ', href: '#faq' },
    ],
    Resources: [
      { name: 'Blog', href: '#' },
      { name: 'Guides', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Support', href: '#' },
    ],
    Company: [
      { name: 'About', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  }

  const socialLinks = [
    { name: 'Twitter', icon: FaTwitter, url: '#', color: '#1DA1F2' },
    { name: 'Instagram', icon: FaInstagram, url: '#', color: '#E4405F' },
    { name: 'LinkedIn', icon: FaLinkedin, url: '#', color: '#0077B5' },
    { name: 'YouTube', icon: FaYoutube, url: '#', color: '#FF0000' },
    { name: 'Discord', icon: FaDiscord, url: '#', color: '#5865F2' },
  ]

  return (
    <footer className="bg-black border-t border-gold/20 pt-16 pb-8 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-bg" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-6 cursor-pointer"
            >
              <div className="w-12 h-12 bg-gold flex items-center justify-center relative overflow-hidden group">
                <span className="text-black font-bebas text-2xl relative z-10">MF</span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div>
                <span className="font-bebas text-2xl tracking-wider text-white block leading-none">
                  MINDFORGE LAB
                </span>
                <span className="font-inter text-[10px] text-gold uppercase tracking-widest">
                  Train Your Mind Like a Weapon
                </span>
              </div>
            </motion.div>

            {/* Description */}
            <p className="font-inter text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              The science-based mental training system for coders, creators, and high-performers. 
              Stop overthinking. Start executing.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <h4 className="font-bebas text-lg text-white mb-3 tracking-wider">
                GET MENTAL EDGE TIPS
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-grow bg-white/5 border border-white/10 px-4 py-2 text-white text-sm focus:border-gold focus:outline-none transition-colors font-inter"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gold text-black font-bebas px-6 py-2 text-sm tracking-wider hover:bg-white transition-colors"
                >
                  JOIN
                </motion.button>
              </div>
              <p className="font-inter text-gray-600 text-xs mt-2">
                One email per week. No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bebas text-xl text-white mb-4 tracking-wider">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#D4AF37' }}
                      className="font-inter text-gray-400 text-sm hover:text-gold transition-colors inline-block"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="font-inter text-gray-600 text-xs uppercase tracking-wider">
                Follow Us:
              </span>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold/50 transition-colors group"
                    aria-label={social.name}
                  >
                    <social.icon className="text-gray-400 group-hover:text-gold transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <p className="font-inter text-gray-500 text-sm">
                © 2024 MindForge Lab. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-gray-600 text-xs">
                <a href="#" className="hover:text-gold transition-colors">Privacy</a>
                <span>•</span>
                <a href="#" className="hover:text-gold transition-colors">Terms</a>
                <span>•</span>
                <a href="#" className="hover:text-gold transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent mt-8"
        />

        {/* Made With Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6"
        >
          <p className="font-inter text-gray-600 text-xs">
            Forged with <span className="text-gold">⚡</span> for high-performers worldwide
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
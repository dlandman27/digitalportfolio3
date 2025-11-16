'use client'

import { motion } from 'framer-motion'
import { Container } from './container'

export function Contact() {
  return (
    <div className="relative h-full flex items-center">
      <Container className="relative w-full h-full">
        <div className="absolute inset-1 sm:inset-2 rounded-4xl ring-2 ring-white/20 border-2 border-white/20 pointer-events-none frosted-backdrop backdrop-blur-xl bg-white/10" />
        
        {/* Title - Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="absolute top-8 left-8 sm:top-12 sm:left-12 z-20"
        >
          <span className="text-sm font-medium text-white/60">Contact</span>
        </motion.div>
        
        <div className="pt-8 pb-8 sm:pt-12 sm:pb-12 relative z-10 flex items-center min-h-[calc(100vh-8rem)]">
          <div className="rounded-4xl p-6 sm:p-8 md:p-10 w-full max-w-4xl mx-auto">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
                Let's Work Together
              </h2>
              <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto">
                Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                className="space-y-6"
              >
                <div className="rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <a
                      href="mailto:dylan@example.com"
                      className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                    >
                      <svg 
                        className="w-5 h-5" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>dylan@example.com</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://github.com/dlandman27"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-white transition-colors"
                      aria-label="GitHub"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/dylanlandman"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-white transition-colors"
                      aria-label="LinkedIn"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
                className="rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Send a Message</h3>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Your Message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-xl text-base font-medium text-white hover:bg-white/15 transition-all"
                  >
                    Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}


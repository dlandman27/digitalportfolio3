'use client'

import { motion } from 'framer-motion'
import { Container } from './container'

export function Hero({ 
  showScrollIndicator = false,
  onScrollClick,
  onProjectsClick,
  onContactClick
}: { 
  showScrollIndicator?: boolean
  onScrollClick?: () => void
  onProjectsClick?: () => void
  onContactClick?: () => void
}) {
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
          <span className="text-sm font-medium text-white/60">Dylan Landman</span>
        </motion.div>
        
        {/* Social Media Links - Top Right */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="absolute top-8 right-8 sm:top-12 sm:right-12 z-20 rounded-2xl p-3 sm:p-4 backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg flex gap-4"
        >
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
          <div className="h-6 w-px bg-white/20" />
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
        </motion.div>
        
        <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 md:pt-32 md:pb-48 relative z-10 flex items-center min-h-[calc(100vh-8rem)]">
          <div className="rounded-4xl p-8 sm:p-12 md:p-16 w-full">
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="font-display text-6xl/[0.9] font-medium tracking-tight text-balance text-white sm:text-8xl/[0.8] md:text-9xl/[0.8] bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent"
            >
              Hi! I'm Dylan{' '}
              <span className="inline-block">
                👋
              </span>
            </motion.h1>
            <motion.p 
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="mt-8 max-w-2xl text-lg/7 font-medium text-white/80 sm:text-xl/8"
            >
              Full-Stack Developer • UX Designer • App Developer
            </motion.p>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
              className="mt-6 flex flex-col gap-x-6 gap-y-4 sm:flex-row"
            >
              <button
                type="button"
                onClick={onProjectsClick}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-xl text-base font-medium text-white"
              >
                View My Projects
                <svg 
                  className="ml-2 w-4 h-4" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-white/20 bg-transparent backdrop-blur-xl text-base font-medium text-white"
              >
                Contact Me
                <svg 
                  className="ml-2 w-4 h-4" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator - only on first section */}
        {showScrollIndicator && (
          <motion.button
            type="button"
            onClick={onScrollClick}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-row items-center gap-4 px-4 py-2 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 cursor-pointer hover:bg-black/50 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
            <span className="text-base font-medium text-white">Scroll to view more</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.button>
        )}
      </Container>
    </div>
  )
}


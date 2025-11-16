'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

interface SectionNavigatorProps {
  currentSection: number
  sectionNames: string[]
  onSectionClick: (index: number) => void
  scrollProgress?: number
  fromSection?: number
  toSection?: number
}

export function SectionNavigator({ 
  currentSection, 
  sectionNames,
  onSectionClick,
  scrollProgress,
  fromSection,
  toSection
}: SectionNavigatorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [displayName, setDisplayName] = useState(sectionNames[currentSection] || `${currentSection + 1} / ${sectionNames.length}`)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastProgressRef = useRef<number | undefined>(undefined)

  // Update display name when section changes or during transition
  useEffect(() => {
    if (scrollProgress !== undefined && fromSection !== undefined && toSection !== undefined) {
      // Only update when crossing the 50% threshold
      const crossedThreshold = 
        (lastProgressRef.current === undefined || lastProgressRef.current <= 0.5) && 
        scrollProgress > 0.5
      
      if (crossedThreshold) {
        setDisplayName(sectionNames[toSection] || sectionNames[currentSection])
      }
      lastProgressRef.current = scrollProgress
    } else {
      // No transition, just show current section
      const newName = sectionNames[currentSection] || `${currentSection + 1} / ${sectionNames.length}`
      if (newName !== displayName) {
        setDisplayName(newName)
      }
      lastProgressRef.current = undefined
    }
  }, [scrollProgress, fromSection, toSection, currentSection, sectionNames, displayName])

  // Calculate progress during transition
  const getProgress = () => {
    if (scrollProgress !== undefined && fromSection !== undefined && toSection !== undefined) {
      // Interpolate progress between sections
      const fromProgress = (fromSection + 1) / sectionNames.length
      const toProgress = (toSection + 1) / sectionNames.length
      return fromProgress + (toProgress - fromProgress) * scrollProgress
    }
    return (currentSection + 1) / sectionNames.length
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-full right-0 mb-2 rounded-xl p-4 backdrop-blur-xl bg-black/60 border border-white/30 shadow-xl"
          >
            <div className="space-y-2">
              {sectionNames.map((name, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onSectionClick(index)
                    setIsOpen(false)
                  }}
                  className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentSection === index
                      ? 'bg-white/20 text-white border border-white/30'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex flex-col items-end gap-2">
        {/* Progress Bar */}
        <div className="w-[80px] h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-white/60 rounded-full"
            animate={{ 
              width: `${getProgress() * 100}%` 
            }}
            transition={{ duration: scrollProgress !== undefined ? 0 : 0.3, ease: 'easeOut' }}
          />
        </div>
        
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full px-6 py-2.5 backdrop-blur-xl bg-black/60 border border-white/30 shadow-lg text-white text-sm font-medium hover:bg-black/70 transition-colors whitespace-nowrap min-w-[140px] relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={displayName}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="inline-block"
            >
              {displayName}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  )
}


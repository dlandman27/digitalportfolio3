'use client'

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'

export interface ScrollNavigatorRef {
  scrollToNext: () => void
  scrollToSection: (index: number) => void
}

export const ScrollNavigator = forwardRef<ScrollNavigatorRef, {
  children: React.ReactNode
  onSectionChange?: (section: number) => void
  onScrollProgress?: (progress: number, fromSection: number, toSection: number) => void
}>(({ 
  children, 
  onSectionChange,
  onScrollProgress
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const isScrollingRef = useRef(false)
  const currentSectionRef = useRef(0)
  const scrollFromSectionRef = useRef(0)
  const scrollToSectionRef = useRef<((index: number) => void) | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const sections = container.querySelectorAll('section')
    const totalSections = sections.length

    const scrollToSection = (index: number) => {
      if (index < 0 || index >= totalSections || isScrollingRef.current) return
      
      isScrollingRef.current = true
      const targetSection = sections[index]
      if (targetSection) {
        const startPosition = container.scrollTop
        const targetPosition = targetSection.offsetTop
        const distance = targetPosition - startPosition
        const duration = 1500 // Slower scroll (1.5 seconds)
        let startTime: number | null = null

        // Smooth easing function (ease-in-out cubic)
        const easeInOutCubic = (t: number): number => {
          return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2
        }

        const animateScroll = (currentTime: number) => {
          if (startTime === null) {
            startTime = currentTime
            scrollFromSectionRef.current = currentSectionRef.current
          }
          
          const elapsed = currentTime - startTime
          const progress = Math.min(elapsed / duration, 1)
          const easedProgress = easeInOutCubic(progress)
          
          container.scrollTop = startPosition + distance * easedProgress

          // Update gradient during scroll
          onScrollProgress?.(easedProgress, scrollFromSectionRef.current, index)

          if (progress < 1) {
            requestAnimationFrame(animateScroll)
          } else {
            // Ensure we're exactly at the target
            container.scrollTop = targetPosition
            currentSectionRef.current = index
            isScrollingRef.current = false
            onSectionChange?.(index)
            onScrollProgress?.(1, scrollFromSectionRef.current, index)
          }
        }

        requestAnimationFrame(animateScroll)
      }
    }

    // Store scrollToSection in ref so it can be accessed
    scrollToSectionRef.current = scrollToSection

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      
      if (isScrollingRef.current) return

      const delta = e.deltaY
      const threshold = 30 // Lower threshold for more responsive navigation

      if (Math.abs(delta) > threshold) {
        if (delta > 0) {
          // Scrolling down - go to next section
          scrollToSection(currentSectionRef.current + 1)
        } else {
          // Scrolling up - go to previous section
          scrollToSection(currentSectionRef.current - 1)
        }
      }
    }

    // Track current section based on scroll position
    const handleScroll = () => {
      if (isScrollingRef.current) return
      
      const scrollTop = container.scrollTop
      const sectionHeights = Array.from(sections).map(section => section.offsetTop)
      
      for (let i = sectionHeights.length - 1; i >= 0; i--) {
        if (scrollTop >= sectionHeights[i] - 100) {
          if (currentSectionRef.current !== i) {
            currentSectionRef.current = i
            onSectionChange?.(i)
          }
          break
        }
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('scroll', handleScroll)

    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('scroll', handleScroll)
    }
  }, [onSectionChange, onScrollProgress])

  useImperativeHandle(ref, () => ({
    scrollToNext: () => {
      if (scrollToSectionRef.current) {
        scrollToSectionRef.current(currentSectionRef.current + 1)
      }
    },
    scrollToSection: (index: number) => {
      if (scrollToSectionRef.current) {
        scrollToSectionRef.current(index)
      }
    }
  }))

  return (
    <div 
      ref={containerRef} 
      className="h-screen overflow-y-scroll overflow-x-hidden hide-scrollbar" 
      style={{ scrollBehavior: 'auto' }}
    >
      {children}
    </div>
  )
})


'use client'

import { useState, useRef } from 'react'
import { AboutMe } from './about-me'
import { Contact } from './contact'
import { CursorFollower } from './cursor-follower'
import { GradientManager } from './gradient-manager'
import { Hero } from './hero'
import { Portfolio } from './portfolio'
import { ScrollNavigator } from './scroll-navigator'
import type { ScrollNavigatorRef } from './scroll-navigator'
import { SectionNavigator } from './section-navigator'

export function HomePage() {
  const [currentSection, setCurrentSection] = useState(0)
  const [scrollProgress, setScrollProgress] = useState<number | undefined>(undefined)
  const [fromSection, setFromSection] = useState<number | undefined>(undefined)
  const [toSection, setToSection] = useState<number | undefined>(undefined)
  const scrollNavigatorRef = useRef<ScrollNavigatorRef>(null)

  const handleScrollProgress = (progress: number, from: number, to: number) => {
    setScrollProgress(progress)
    setFromSection(from)
    setToSection(to)
    if (progress === 1) {
      // Reset after animation completes
      setTimeout(() => {
        setScrollProgress(undefined)
        setFromSection(undefined)
        setToSection(undefined)
      }, 100)
    }
  }

  const sectionNames = ['Dylan Landman', 'About Me', 'Portfolio', 'Contact']

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Custom Cursor Follower */}
      <CursorFollower />
      
      {/* Fixed Background with Dynamic Gradient */}
      <div className="fixed inset-0 -z-10">
        <GradientManager 
          currentSection={currentSection}
          scrollProgress={scrollProgress}
          fromSection={fromSection}
          toSection={toSection}
        />
      </div>
      
      {/* Section Navigator */}
      <SectionNavigator
        currentSection={currentSection}
        sectionNames={sectionNames}
        onSectionClick={(index) => scrollNavigatorRef.current?.scrollToSection(index)}
        scrollProgress={scrollProgress}
        fromSection={fromSection}
        toSection={toSection}
      />
      
      {/* Scrollable Content */}
      <ScrollNavigator 
        ref={scrollNavigatorRef}
        onSectionChange={setCurrentSection}
        onScrollProgress={handleScrollProgress}
      >
        <section className="h-screen p-1">
          <Hero 
            showScrollIndicator={true} 
            onScrollClick={() => scrollNavigatorRef.current?.scrollToNext()}
            onProjectsClick={() => scrollNavigatorRef.current?.scrollToSection(2)}
            onContactClick={() => scrollNavigatorRef.current?.scrollToSection(3)}
          />
        </section>
        <section className="h-screen p-1">
          <AboutMe onScrollClick={() => scrollNavigatorRef.current?.scrollToNext()} />
        </section>
        <section className="h-screen p-1">
          <Portfolio />
        </section>
        <section className="h-screen p-1">
          <Contact />
        </section>
      </ScrollNavigator>
    </div>
  )
}


'use client'

import { useEffect, useState, useRef } from 'react'

// Base positions and colors for each section
const sectionGradients = [
  // Section 0 - Hero (vibrant reds/oranges/yellows)
  {
    positions: [
      { x: 15, y: 20 },
      { x: 80, y: 25 },
      { x: 60, y: 65 },
      { x: 35, y: 50 },
      { x: 10, y: 75 },
      { x: 85, y: 60 },
      { x: 45, y: 30 },
    ],
    colors: ['#000000', '#ff1744', '#ff6d00', '#ffd600', '#c62828', '#ff8f00', '#ffffff'],
  },
  // Section 1 - Feature (blues) - dynamic spread across entire screen
  {
    positions: [
      { x: 15, y: 10 },
      { x: 85, y: 15 },
      { x: 50, y: 25 },
      { x: 25, y: 50 },
      { x: 75, y: 45 },
      { x: 10, y: 70 },
      { x: 90, y: 80 },
    ],
    colors: ['#000000', '#1e3a8a', '#3b82f6', '#60a5fa', '#1e40af', '#2563eb', '#93c5fd'],
  },
  // Section 2 - Portfolio (purples/teals) - spread across top and bottom
  {
    positions: [
      { x: 25, y: 10 },
      { x: 75, y: 12 },
      { x: 50, y: 85 },
      { x: 20, y: 88 },
      { x: 80, y: 90 },
      { x: 40, y: 8 },
      { x: 60, y: 92 },
    ],
    colors: ['#000000', '#7c3aed', '#a855f7', '#14b8a6', '#6d28d9', '#8b5cf6', '#2dd4bf'],
  },
  // Section 3 - Contact (cyans/blues) - scattered across edges
  {
    positions: [
      { x: 5, y: 20 },
      { x: 95, y: 25 },
      { x: 10, y: 80 },
      { x: 90, y: 75 },
      { x: 50, y: 5 },
      { x: 50, y: 95 },
      { x: 25, y: 50 },
    ],
    colors: ['#000000', '#0891b2', '#06b6d4', '#22d3ee', '#0e7490', '#14b8a6', '#67e8f9'],
  },
]

// Helper function to interpolate between two hex colors
function interpolateColor(color1: string, color2: string, factor: number): string {
  const hex1 = color1.replace('#', '')
  const hex2 = color2.replace('#', '')
  
  const r1 = parseInt(hex1.substring(0, 2), 16)
  const g1 = parseInt(hex1.substring(2, 4), 16)
  const b1 = parseInt(hex1.substring(4, 6), 16)
  
  const r2 = parseInt(hex2.substring(0, 2), 16)
  const g2 = parseInt(hex2.substring(2, 4), 16)
  const b2 = parseInt(hex2.substring(4, 6), 16)
  
  const r = Math.round(r1 + (r2 - r1) * factor)
  const g = Math.round(g1 + (g2 - g1) * factor)
  const b = Math.round(b1 + (b2 - b1) * factor)
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

export function GradientManager({ 
  currentSection,
  scrollProgress,
  fromSection,
  toSection
}: { 
  currentSection: number
  scrollProgress?: number
  fromSection?: number
  toSection?: number
}) {
  const [currentPositions, setCurrentPositions] = useState(sectionGradients[0].positions)
  const [currentColors, setCurrentColors] = useState(sectionGradients[0].colors)

  useEffect(() => {
    // If we have scroll progress, interpolate between sections
    // Both positions and colors use the exact same scrollProgress for perfect synchronization
    if (scrollProgress !== undefined && fromSection !== undefined && toSection !== undefined) {
      const fromIndex = Math.max(0, Math.min(fromSection, sectionGradients.length - 1))
      const toIndex = Math.max(0, Math.min(toSection, sectionGradients.length - 1))
      const fromGradient = sectionGradients[fromIndex]
      const toGradient = sectionGradients[toIndex]

      // Use the same progress value for both positions and colors to ensure perfect sync
      const progress = scrollProgress

      // Interpolate positions using the same progress
      const interpolatedPositions = fromGradient.positions.map((from, i) => {
        const to = toGradient.positions[i] || from
        return {
          x: from.x + (to.x - from.x) * progress,
          y: from.y + (to.y - from.y) * progress,
        }
      })

      // Interpolate colors using the exact same progress value
      const interpolatedColors = fromGradient.colors.map((fromColor, i) => {
        const toColor = toGradient.colors[i] || fromColor
        return interpolateColor(fromColor, toColor, progress)
      })

      // Update both in the same render cycle for perfect synchronization
      setCurrentPositions(interpolatedPositions)
      setCurrentColors(interpolatedColors)
    } else {
      // Otherwise, use current section
      const targetIndex = Math.max(0, Math.min(currentSection, sectionGradients.length - 1))
      setCurrentPositions(sectionGradients[targetIndex].positions)
      setCurrentColors(sectionGradients[targetIndex].colors)
    }
  }, [currentSection, scrollProgress, fromSection, toSection])

  const gradientStyle = {
    background: `
      radial-gradient(at ${currentPositions[0].x}% ${currentPositions[0].y}%, ${currentColors[0]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[1].x}% ${currentPositions[1].y}%, ${currentColors[1]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[2].x}% ${currentPositions[2].y}%, ${currentColors[2]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[3].x}% ${currentPositions[3].y}%, ${currentColors[3]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[4].x}% ${currentPositions[4].y}%, ${currentColors[4]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[5].x}% ${currentPositions[5].y}%, ${currentColors[5]} 0px, transparent 50%),
      radial-gradient(at ${currentPositions[6].x}% ${currentPositions[6].y}%, ${currentColors[6]} 0px, transparent 50%),
      #000000
    `,
    mixBlendMode: 'normal' as React.CSSProperties['mixBlendMode'],
  }

  // Static opacity across all sections
  const opacity = 0.8

  return (
    <div
      className="absolute inset-0 noise"
      style={{ ...gradientStyle, opacity }}
    />
  )
}


'use client'

import { useEffect, useState, useRef } from 'react'

export function CursorFollower() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [size, setSize] = useState(40)
  const [isHovering, setIsHovering] = useState(false)
  const [linkPreview, setLinkPreview] = useState<{ url: string; text: string } | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [previewAlignRight, setPreviewAlignRight] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | undefined>(undefined)
  const targetPosition = useRef({ x: 0, y: 0 })
  const currentPosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Check if mobile/touch device
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(isTouchDevice || isSmallScreen)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    const updateCursor = (e: MouseEvent) => {
      // Skip if mobile (will be checked via state)
      if (isMobile) return
      targetPosition.current = { x: e.clientX, y: e.clientY }
      
      // Check if hovering over interactive elements
      const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement
      const linkElement = target?.closest('a') as HTMLAnchorElement
      const buttonElement = target?.closest('button') as HTMLButtonElement
      
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          buttonElement ||
          linkElement ||
          target.getAttribute('role') === 'button' ||
          target.style.cursor === 'pointer')
      ) {
        setSize(80)
        setIsHovering(true)
        
        // Get link preview if it's a link
        if (linkElement) {
          const href = linkElement.href || linkElement.getAttribute('href') || ''
          let displayUrl = href
          try {
            if (href && href.startsWith('http')) {
              const url = new URL(href)
              displayUrl = url.pathname + (url.search || '') + (url.hash || '')
            } else if (href) {
              displayUrl = href
            }
          } catch {
            displayUrl = href
          }
          const text = linkElement.textContent?.trim() || linkElement.getAttribute('aria-label') || linkElement.title || displayUrl || 'Link'
          setLinkPreview({ url: href, text })
        } else {
          setLinkPreview(null)
        }
      } else {
        setSize(40)
        setIsHovering(false)
        setLinkPreview(null)
      }
    }

    const animate = () => {
      if (isMobile) return
      
      // Smooth interpolation for cursor position
      const dx = targetPosition.current.x - currentPosition.current.x
      const dy = targetPosition.current.y - currentPosition.current.y
      
      currentPosition.current.x += dx * 0.15
      currentPosition.current.y += dy * 0.15
      
      // Offset the cursor follower slightly lower and to the right
      const newX = currentPosition.current.x + 8
      const newY = currentPosition.current.y + 8
      
      setPosition({
        x: newX,
        y: newY,
      })
      
      // Check if we're near the right edge (within 250px) to right-align preview
      if (linkPreview) {
        const windowWidth = window.innerWidth
        const previewWidth = 200 // max-width of preview
        const threshold = 250
        setPreviewAlignRight(newX + previewWidth > windowWidth - threshold)
      }
      
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    if (!isMobile) {
      animationFrameRef.current = requestAnimationFrame(animate)
      window.addEventListener('mousemove', updateCursor)
    }

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      window.removeEventListener('resize', checkMobile)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isMobile])

  // Don't render on mobile
  if (isMobile) {
    return null
  }

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed z-[9999]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
        willChange: 'transform',
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          border: `${isHovering ? '4px' : '2px'} solid rgba(255, 255, 255, 0.5)`,
          background: 'transparent',
          transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1), height 0.4s cubic-bezier(0.4, 0, 0.2, 1), border-width 0.3s ease, opacity 0.3s ease',
          opacity: linkPreview ? 0 : 1,
        }}
      />
      
      {/* Link preview */}
      {linkPreview && (
        <div
          className="absolute rounded-lg px-3 py-2 backdrop-blur-xl bg-black/60 border border-white/30 shadow-xl"
          style={{
            top: `${size / 2 + 8}px`,
            ...(previewAlignRight 
              ? { right: `${size / 2 + 8}px` }
              : { left: `${size / 2 + 8}px` }
            ),
            whiteSpace: 'nowrap',
            maxWidth: '200px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          <div className="text-xs text-white font-medium truncate">
            {linkPreview.text}
          </div>
          <div className="text-xs text-white/80 truncate mt-1">
            {(() => {
              try {
                if (linkPreview.url.startsWith('http')) {
                  const url = new URL(linkPreview.url)
                  return url.pathname + (url.search || '') + (url.hash || '')
                }
                return linkPreview.url
              } catch {
                return linkPreview.url
              }
            })()}
          </div>
        </div>
      )}
    </div>
  )
}


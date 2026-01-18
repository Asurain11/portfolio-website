"use client"

import { useEffect } from "react"

export default function EnhancedNavigation() {
  useEffect(() => {
    // Enhanced mobile navigation behavior
    const handleTouchStart = (e: TouchEvent) => {
      // Prevent navigation menu from closing on touch scroll
      const nav = document.querySelector('.card-nav')
      if (nav && nav.contains(e.target as Node)) {
        e.stopPropagation()
      }
    }

    // Improved scroll behavior for mobile
    const handleScroll = () => {
      const nav = document.querySelector('.card-nav-container') as HTMLElement
      if (!nav) return

      const scrollY = window.scrollY
      
      // Hide navigation on scroll down, show on scroll up (mobile only)
      if (window.innerWidth <= 768) {
        if (scrollY > 100) {
          nav.style.transform = `translateX(-50%) translateY(-20px)`
          nav.style.opacity = '0.9'
        } else {
          nav.style.transform = `translateX(-50%) translateY(0)`
          nav.style.opacity = '1'
        }
      }
    }

    // Throttled scroll handler
    let ticking = false
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('scroll', throttledScroll, { passive: true })

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('scroll', throttledScroll)
    }
  }, [])

  return null
}
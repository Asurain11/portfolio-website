"use client"

import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"

interface SmoothScrollProps {
  children: ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Make lenis available globally for scroll-to-section functionality
    // @ts-ignore
    window.lenis = lenis

    // Enhanced scroll-to-section functionality
    const scrollToSection = (target: string | HTMLElement, offset = 100) => {
      let element: HTMLElement | null = null
      
      if (typeof target === "string") {
        // Handle different target formats
        if (target === "top" || target === "home" || target === "") {
          lenis.scrollTo(0)
          return
        }
        
        // Remove # if present
        const id = target.replace("#", "")
        element = document.getElementById(id)
      } else {
        element = target
      }

      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = Math.max(0, elementPosition - offset)
        lenis.scrollTo(offsetPosition)
      }
    }

    // Make scrollToSection available globally
    // @ts-ignore
    window.scrollToSection = scrollToSection

    // Handle hash navigation on page load and hash changes
    const handleHashNavigation = () => {
      const hash = window.location.hash
      if (hash) {
        setTimeout(() => {
          scrollToSection(hash, 100)
        }, 100)
      }
    }

    // Initial hash navigation
    handleHashNavigation()
    
    // Listen for hash changes
    window.addEventListener("hashchange", handleHashNavigation)

    return () => {
      window.removeEventListener("hashchange", handleHashNavigation)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}

"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronUp } from "lucide-react"
import { useScrollToSection } from "@/hooks/use-scroll-to-section"

interface ScrollToTopProps {
  showAfter?: number
  className?: string
}

export default function ScrollToTop({ showAfter = 300, className = "" }: ScrollToTopProps) {
  const [isClient, setIsClient] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const progressRef = useRef<SVGCircleElement>(null)
  const { scrollToTop } = useScrollToSection()

  // Ensure we're on the client side
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Progress ring calculations
  const radius = 22
  const circumference = 2 * Math.PI * radius

  const updateProgress = useCallback(() => {
    if (!isClient) return
    
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight
    ) - window.innerHeight
    
    // Calculate progress percentage
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0
    
    // Update state for visibility
    setIsVisible(scrollTop > showAfter)
    setScrollProgress(progress)
    
    // Direct DOM manipulation for hyper-smooth updates
    if (progressRef.current) {
      const offset = circumference - (progress / 100) * circumference
      progressRef.current.style.strokeDashoffset = `${offset}`
    }
  }, [showAfter, circumference, isClient])

  useEffect(() => {
    if (!isClient) return
    
    // Initial calculation
    updateProgress()

    // Use both scroll event and Lenis for maximum compatibility
    const handleScroll = () => {
      updateProgress()
    }

    // Native scroll listener with passive for performance
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    // Also listen to Lenis scroll if available for smoother updates
    const checkLenis = () => {
      const lenis = (window as any).lenis
      if (lenis) {
        lenis.on("scroll", handleScroll)
        return () => lenis.off("scroll", handleScroll)
      }
      return undefined
    }
    
    const lenisCleanup = checkLenis()
    
    // Fallback: Use requestAnimationFrame for continuous updates
    let animationId: number
    const animate = () => {
      updateProgress()
      animationId = requestAnimationFrame(animate)
    }
    
    // Only start animation after hydration
    const timeoutId = setTimeout(() => {
      animationId = requestAnimationFrame(animate)
    }, 100)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (lenisCleanup) lenisCleanup()
      clearTimeout(timeoutId)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [updateProgress, isClient])

  const handleClick = () => {
    scrollToTop("smooth")
  }

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return null
  }

  return (
    <button
      onClick={handleClick}
      className={`
        scroll-to-top-button
        fixed bottom-6 right-6 z-50 
        w-14 h-14 
        rounded-full 
        transition-all duration-500 ease-out
        flex items-center justify-center
        group
        ${isVisible 
          ? "opacity-100 translate-y-0 pointer-events-auto" 
          : "opacity-0 translate-y-8 pointer-events-none"
        }
        ${className}
      `}
      aria-label={`Scroll to top - ${Math.round(scrollProgress)}% scrolled`}
      title={`Back to top (${Math.round(scrollProgress)}%)`}
    >
      {/* Outer glow effect */}
      <div 
        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] blur-lg transition-all duration-300"
        style={{ opacity: 0.3 + (scrollProgress / 100) * 0.3 }}
      />
      
      {/* Background with gradient border */}
      <div className="absolute inset-0 rounded-full bg-[#0a0a0f]/90 backdrop-blur-md border border-white/10 group-hover:border-white/25 transition-all duration-300" />
      
      {/* Progress ring SVG */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 56 56"
        style={{ transform: "rotate(-90deg)" }}
      >
        {/* Background circle */}
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="2"
        />
        {/* Progress circle - Direct DOM ref for real-time updates */}
        <circle
          ref={progressRef}
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="url(#scrollProgressGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          style={{
            transition: "stroke-dashoffset 0.05s linear",
            filter: "drop-shadow(0 0 4px rgba(255, 159, 252, 0.5))"
          }}
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="scrollProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9FFC" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#5227FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Percentage text (shows on hover) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span className="text-[10px] font-bold text-white/90">{Math.round(scrollProgress)}%</span>
      </div>

      {/* Arrow icon with animation */}
      <div className="relative z-10 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-200">
        <ChevronUp 
          className="w-5 h-5 text-white transition-transform duration-300" 
          strokeWidth={2.5}
        />
      </div>

      {/* Pulse effect at 100% */}
      {scrollProgress >= 99 && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] animate-ping opacity-20" />
      )}
    </button>
  )
}
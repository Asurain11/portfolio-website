"use client"

import { useCallback, useEffect } from "react"

interface ScrollToSectionOptions {
  offset?: number
  behavior?: ScrollBehavior
  duration?: number
}

export function useScrollToSection() {
  const scrollToSection = useCallback((
    sectionId: string, 
    options: ScrollToSectionOptions = {}
  ) => {
    const { offset = 100, behavior = "smooth" } = options
    
    // Handle scroll to top for home/root sections
    if (sectionId === "top" || sectionId === "home" || sectionId === "") {
      window.scrollTo({
        top: 0,
        behavior
      })
      return
    }

    const element = document.getElementById(sectionId)
    if (!element) {
      console.warn(`Element with id "${sectionId}" not found`)
      return
    }

    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - offset

    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior
    })
  }, [])

  const scrollToTop = useCallback((behavior: ScrollBehavior = "smooth") => {
    window.scrollTo({
      top: 0,
      behavior
    })
  }, [])

  // Handle hash navigation on page load
  useEffect(() => {
    const handleHashNavigation = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash) {
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
          scrollToSection(hash)
        }, 100)
      }
    }

    // Handle initial load
    handleHashNavigation()

    // Handle hash changes
    window.addEventListener("hashchange", handleHashNavigation)
    
    return () => {
      window.removeEventListener("hashchange", handleHashNavigation)
    }
  }, [scrollToSection])

  return { scrollToSection, scrollToTop }
}
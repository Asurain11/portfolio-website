"use client"

import type React from "react"
import { useLayoutEffect, useRef, useState, useCallback } from "react"
import { gsap } from "gsap"
import { ArrowUpRight } from "lucide-react"

type CardNavLink = {
  label: string
  href: string
  ariaLabel: string
}

export type CardNavItem = {
  label: string
  bgColor: string
  textColor: string
  links: CardNavLink[]
}

export interface CardNavProps {
  logo?: string
  logoAlt?: string
  items: CardNavItem[]
  className?: string
  ease?: string
  baseColor?: string
  menuColor?: string
  buttonBgColor?: string
  buttonTextColor?: string
}

const CardNav: React.FC<CardNavProps> = ({
  logo,
  logoAlt = "Logo",
  items,
  className = "",
  ease = "expo.out",
  baseColor = "#fff",
  menuColor,
  buttonBgColor,
  buttonTextColor,
}) => {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  const calculateHeight = () => {
    const navEl = navRef.current
    if (!navEl) return 260

    const isMobile = window.matchMedia("(max-width: 768px)").matches
    if (isMobile) {
      const contentEl = navEl.querySelector(".card-nav-content") as HTMLElement
      if (contentEl) {
        const wasVisible = contentEl.style.visibility
        const wasPointerEvents = contentEl.style.pointerEvents
        const wasPosition = contentEl.style.position
        const wasHeight = contentEl.style.height

        contentEl.style.visibility = "visible"
        contentEl.style.pointerEvents = "auto"
        contentEl.style.position = "static"
        contentEl.style.height = "auto"

        contentEl.offsetHeight

        const topBar = 60
        const padding = 16
        const contentHeight = contentEl.scrollHeight

        contentEl.style.visibility = wasVisible
        contentEl.style.pointerEvents = wasPointerEvents
        contentEl.style.position = wasPosition
        contentEl.style.height = wasHeight

        return topBar + contentHeight + padding
      }
    }
    return 260
  }

  const toggleMenu = useCallback(() => {
    if (isAnimating) return

    const navEl = navRef.current
    if (!navEl) return

    setIsAnimating(true)

    if (!isExpanded) {
      // Opening
      setIsHamburgerOpen(true)
      setIsExpanded(true)

      // Reset cards before animating
      gsap.set(cardsRef.current, { y: 30, opacity: 0, scale: 0.95, rotateX: -8 })

      const targetHeight = calculateHeight()

      gsap.to(navEl, {
        height: targetHeight,
        duration: 0.6,
        ease: "power4.out",
        onComplete: () => setIsAnimating(false),
      })

      gsap.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        duration: 0.5,
        ease: "back.out(1.2)",
        stagger: 0.12,
        delay: 0.15,
      })
    } else {
      // Closing
      setIsHamburgerOpen(false)

      // Animate cards out first
      gsap.to(cardsRef.current, {
        y: -20,
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.in",
        stagger: 0.05,
      })

      // Then collapse the nav
      gsap.to(navEl, {
        height: 60,
        duration: 0.5,
        ease: "power3.inOut",
        delay: 0.15,
        onComplete: () => {
          setIsExpanded(false)
          setIsAnimating(false)
          // Reset overflow
          gsap.set(navEl, { overflow: "hidden" })
        },
      })
    }
  }, [isExpanded, isAnimating])

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el
  }

  const handleLinkClick = (href: string) => {
    if (isExpanded && !isAnimating) {
      setIsHamburgerOpen(false)
      setIsAnimating(true)

      const navEl = navRef.current

      gsap.to(cardsRef.current, {
        y: -20,
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.in",
        stagger: 0.05,
      })

      gsap.to(navEl, {
        height: 60,
        duration: 0.5,
        ease: "power3.inOut",
        delay: 0.15,
        onComplete: () => {
          setIsExpanded(false)
          setIsAnimating(false)

          // Navigate after close
          if (href.startsWith("#")) {
            const element = document.querySelector(href)
            if (element) {
              element.scrollIntoView({ behavior: "smooth" })
            }
          } else {
            window.open(href, "_blank")
          }
        },
      })
    } else if (!isAnimating) {
      if (href.startsWith("#")) {
        const element = document.querySelector(href)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      } else {
        window.open(href, "_blank")
      }
    }
  }

  useLayoutEffect(() => {
    const navEl = navRef.current
    if (!navEl) return

    gsap.set(navEl, { height: 60, overflow: "hidden" })
    gsap.set(cardsRef.current, { y: 30, opacity: 0, scale: 0.95, rotateX: -8 })

    return () => {
      gsap.killTweensOf(navEl)
      gsap.killTweensOf(cardsRef.current)
    }
  }, [])

  useLayoutEffect(() => {
    const handleResize = () => {
      if (isExpanded && navRef.current) {
        const newHeight = calculateHeight()
        gsap.set(navRef.current, { height: newHeight })
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isExpanded])

  return (
    <div
      className={`card-nav-container fixed left-1/2 -translate-x-1/2 w-[90%] max-w-[800px] z-[99] top-[1.2em] md:top-[2em] ${className}`}
    >
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""} block h-[60px] p-0 rounded-xl shadow-md relative overflow-hidden will-change-[height]`}
        style={{ backgroundColor: baseColor }}
      >
        {/* Top bar with hamburger, logo, and CTA */}
        <div className="card-nav-top absolute inset-x-0 top-0 h-[60px] flex items-center justify-between p-2 pl-[1.1rem] z-[2]">
          {/* Hamburger menu */}
          <div
            className={`hamburger-menu ${isHamburgerOpen ? "open" : ""} group h-full flex flex-col items-center justify-center cursor-pointer gap-[6px] order-2 md:order-none`}
            onClick={toggleMenu}
            role="button"
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            tabIndex={0}
            style={{ color: menuColor || "#000" }}
          >
            <div
              className={`hamburger-line w-[30px] h-[2px] bg-current transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [transform-origin:50%_50%] ${
                isHamburgerOpen ? "translate-y-[4px] rotate-45" : ""
              } group-hover:opacity-75`}
            />
            <div
              className={`hamburger-line w-[30px] h-[2px] bg-current transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [transform-origin:50%_50%] ${
                isHamburgerOpen ? "-translate-y-[4px] -rotate-45" : ""
              } group-hover:opacity-75`}
            />
          </div>

          {/* Logo */}
          <div className="logo-container flex items-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 order-1 md:order-none">
            {logo ? (
              <img src={logo || "/placeholder.svg"} alt={logoAlt} className="logo h-[28px]" />
            ) : (
              <span className="text-xl font-bold tracking-tight" style={{ color: menuColor || "#000" }}>
                AS
              </span>
            )}
          </div>

          {/* CTA Button */}
          <button
            type="button"
            className="card-nav-cta-button hidden md:inline-flex border-0 rounded-[calc(0.75rem-0.2rem)] px-4 items-center h-full font-medium cursor-pointer transition-colors duration-300 hover:opacity-90"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            onClick={() => handleLinkClick("#contact")}
          >
            Get in Touch
          </button>
        </div>

        {/* Expandable content with cards */}
        <div
          className={`card-nav-content absolute left-0 right-0 top-[60px] bottom-0 p-2 flex flex-col items-stretch gap-2 justify-start z-[1] ${
            isExpanded ? "visible pointer-events-auto" : "invisible pointer-events-none"
          } md:flex-row md:items-end md:gap-[12px]`}
          style={{ perspective: "1000px" }}
          aria-hidden={!isExpanded}
        >
          {(items || []).slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card select-none relative flex flex-col gap-2 p-[12px_16px] rounded-[calc(0.75rem-0.2rem)] min-w-0 flex-[1_1_auto] h-auto min-h-[60px] md:h-full md:min-h-0 md:flex-[1_1_0%] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] hover:shadow-lg"
              ref={setCardRef(idx)}
              style={{
                backgroundColor: item.bgColor,
                color: item.textColor,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="nav-card-label font-normal tracking-[-0.5px] text-[18px] md:text-[22px]">
                {item.label}
              </div>
              <div className="nav-card-links mt-auto flex flex-col gap-[2px]">
                {item.links?.map((lnk, i) => (
                  <button
                    key={`${lnk.label}-${i}`}
                    className="nav-card-link inline-flex items-center gap-[6px] no-underline cursor-pointer transition-opacity duration-300 hover:opacity-75 text-[15px] md:text-[16px] bg-transparent border-0 text-left"
                    style={{ color: item.textColor }}
                    onClick={() => handleLinkClick(lnk.href)}
                    aria-label={lnk.ariaLabel}
                  >
                    <ArrowUpRight className="nav-card-link-icon shrink-0 w-4 h-4" aria-hidden="true" />
                    {lnk.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default CardNav

"use client"
import { useLayoutEffect, useRef, useState, useCallback } from "react"
import { gsap } from "gsap"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

type NavLink = {
  label: string
  href: string
  ariaLabel: string
}

type NavItem = {
  label: string
  bgColor: string
  textColor: string
  links: NavLink[]
}

const navItems: NavItem[] = [
  {
    label: "About",
    bgColor: "rgba(99, 102, 241, 0.15)",
    textColor: "#e2e8f0",
    links: [
      { label: "Bio", ariaLabel: "About Bio", href: "/about#bio" },
      { label: "Skills", ariaLabel: "My Skills", href: "/about#skills" },
      { label: "Experience", ariaLabel: "Work Experience", href: "/about#experience" },
    ],
  },
  {
    label: "Work",
    bgColor: "rgba(139, 92, 246, 0.15)",
    textColor: "#e2e8f0",
    links: [
      { label: "Projects", ariaLabel: "Featured Projects", href: "/work#projects" },
      { label: "Services", ariaLabel: "My Services", href: "/work#services" },
      { label: "Process", ariaLabel: "My Process", href: "/work#process" },
      { label: "Pricing", ariaLabel: "Pricing Plans", href: "/work#pricing" },
    ],
  },
  {
    label: "Connect",
    bgColor: "rgba(236, 72, 153, 0.15)",
    textColor: "#e2e8f0",
    links: [
      { label: "Testimonials", ariaLabel: "Client Testimonials", href: "/connect#testimonials" },
      { label: "Social", ariaLabel: "Social Links", href: "/connect#social" },
      { label: "Legal", ariaLabel: "Legal Information", href: "/connect#legal" },
    ],
  },
]

export default function Navigation() {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const pathname = usePathname()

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
      setIsHamburgerOpen(true)
      setIsExpanded(true)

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
      setIsHamburgerOpen(false)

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
          gsap.set(navEl, { overflow: "hidden" })
        },
      })
    }
  }, [isExpanded, isAnimating])

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el
  }

  const closeMenu = useCallback(() => {
    if (!isExpanded || isAnimating) return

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
      },
    })
  }, [isExpanded, isAnimating])

  const handleNavClick = useCallback((href: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
    }
    
    closeMenu()
    
    // Handle different navigation scenarios
    if (href === "/") {
      // Navigate to home and scroll to top
      if (pathname !== "/") {
        window.location.href = "/"
      } else {
        // @ts-ignore
        if (window.scrollToSection) {
          // @ts-ignore
          window.scrollToSection("top")
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      }
      return
    }

    // Extract path and hash
    const [path, hash] = href.split("#")
    
    if (path && path !== pathname) {
      // Navigate to different page
      window.location.href = href
    } else if (hash) {
      // Same page, scroll to section
      // @ts-ignore
      if (window.scrollToSection) {
        // @ts-ignore
        window.scrollToSection(hash, 100)
      } else {
        // Fallback
        const element = document.getElementById(hash)
        if (element) {
          const offset = 100
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = Math.max(0, elementPosition - offset)
          window.scrollTo({ top: offsetPosition, behavior: "smooth" })
        }
      }
    }
  }, [pathname, closeMenu])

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
    <div className="card-nav-container fixed left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] max-w-[800px] z-[99] top-[1em] sm:top-[1.2em] md:top-[2em] transition-all duration-300">
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""} block h-[60px] p-0 rounded-xl shadow-lg relative overflow-hidden will-change-[height] backdrop-blur-md border border-white/20`}
        style={{ 
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
        }}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 h-[60px] flex items-center justify-between p-2 pl-[1.1rem] pr-[1rem] z-[2]">
          <div
            className={`hamburger-menu ${isHamburgerOpen ? "open" : ""} group h-full flex flex-col items-center justify-center cursor-pointer gap-[6px] order-2 md:order-none p-2`}
            onClick={toggleMenu}
            role="button"
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            tabIndex={0}
          >
            <div
              className={`hamburger-line w-[24px] sm:w-[30px] h-[2px] bg-white/90 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [transform-origin:50%_50%] ${
                isHamburgerOpen ? "translate-y-[4px] rotate-45" : ""
              } group-hover:opacity-75`}
            />
            <div
              className={`hamburger-line w-[24px] sm:w-[30px] h-[2px] bg-white/90 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] [transform-origin:50%_50%] ${
                isHamburgerOpen ? "-translate-y-[4px] -rotate-45" : ""
              } group-hover:opacity-75`}
            />
          </div>

          <Link
            href="/"
            className="logo-container flex items-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 order-1 md:order-none"
            onClick={(e) => handleNavClick("/", e)}
          >
            <img 
              src="/images/logo.png" 
              alt="Logo" 
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>

          <Link
            href="/contact"
            className="card-nav-cta-button hidden sm:inline-flex border-0 rounded-[calc(0.75rem-0.2rem)] px-3 sm:px-4 py-2 items-center justify-center font-medium cursor-pointer transition-all duration-300 hover:opacity-90 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white shadow-lg text-sm sm:text-base my-auto"
            onClick={(e) => handleNavClick("/contact", e)}
          >
            Get in Touch
          </Link>
        </div>

        <div
          className={`card-nav-content absolute left-0 right-0 top-[60px] bottom-0 p-2 flex flex-col items-stretch gap-2 justify-start z-[1] ${
            isExpanded ? "visible pointer-events-auto" : "invisible pointer-events-none"
          } md:flex-row md:items-end md:gap-[12px]`}
          style={{ perspective: "1000px" }}
          aria-hidden={!isExpanded}
        >
          {navItems.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card select-none relative flex flex-col gap-2 p-[10px_14px] sm:p-[12px_16px] rounded-[calc(0.75rem-0.2rem)] min-w-0 flex-[1_1_auto] h-auto min-h-[60px] md:h-full md:min-h-0 md:flex-[1_1_0%] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] hover:shadow-lg backdrop-blur-sm border border-white/10"
              ref={setCardRef(idx)}
              style={{
                backgroundColor: item.bgColor,
                color: item.textColor,
                transformStyle: "preserve-3d",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)"
              }}
            >
              <div className="nav-card-label font-normal tracking-[-0.5px] text-[16px] sm:text-[18px] md:text-[22px]">
                {item.label}
              </div>
              <div className="nav-card-links mt-auto flex flex-col gap-[2px]">
                {item.links?.map((lnk, i) => (
                  <Link
                    key={`${lnk.label}-${i}`}
                    href={lnk.href}
                    className="nav-card-link inline-flex items-center gap-[6px] no-underline cursor-pointer transition-opacity duration-300 hover:opacity-75 text-[14px] sm:text-[15px] md:text-[16px] bg-transparent border-0 text-left"
                    style={{ color: item.textColor }}
                    onClick={(e) => handleNavClick(lnk.href, e)}
                    aria-label={lnk.ariaLabel}
                  >
                    <ArrowUpRight className="nav-card-link-icon shrink-0 w-3.5 sm:w-4 h-3.5 sm:h-4" aria-hidden="true" />
                    {lnk.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}

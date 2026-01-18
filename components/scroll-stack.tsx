"use client"

import type React from "react"
import { useLayoutEffect, useRef, useCallback } from "react"
import type { ReactNode } from "react"

export interface ScrollStackItemProps {
  itemClassName?: string
  children: ReactNode
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = "" }) => (
  <div
    className={`scroll-stack-card relative w-full min-h-[350px] p-8 md:p-12 rounded-[40px] shadow-2xl box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: "hidden",
      transformStyle: "preserve-3d",
    }}
  >
    {children}
  </div>
)

interface ScrollStackProps {
  className?: string
  children: ReactNode
  itemDistance?: number
  itemScale?: number
  itemStackDistance?: number
  stackPosition?: string
  scaleEndPosition?: string
  baseScale?: number
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 80,
  itemScale = 0.02,
  itemStackDistance = 25,
  stackPosition = "15%",
  scaleEndPosition = "10%",
  baseScale = 0.88,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLElement[]>([])
  const lastTransformsRef = useRef(new Map<number, { translateY: number; scale: number; brightness: number }>())
  const rafRef = useRef<number | null>(null)

  const calculateProgress = useCallback((scrollTop: number, start: number, end: number) => {
    if (scrollTop < start) return 0
    if (scrollTop > end) return 1
    return (scrollTop - start) / (end - start)
  }, [])

  const parsePercentage = useCallback((value: string | number, containerHeight: number) => {
    if (typeof value === "string" && value.includes("%")) {
      return (Number.parseFloat(value) / 100) * containerHeight
    }
    return Number.parseFloat(value as string)
  }, [])

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || !containerRef.current) return

    const scrollTop = window.scrollY
    const containerHeight = window.innerHeight
    const containerRect = containerRef.current.getBoundingClientRect()
    const containerTop = containerRect.top + scrollTop

    const stackPositionPx = parsePercentage(stackPosition, containerHeight)
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight)

    // Find the end marker
    const endElement = containerRef.current.querySelector(".scroll-stack-end") as HTMLElement | null
    const endElementTop = endElement
      ? endElement.getBoundingClientRect().top + scrollTop
      : containerTop + containerRef.current.offsetHeight

    cardsRef.current.forEach((card, i) => {
      if (!card) return

      const cardRect = card.getBoundingClientRect()
      const cardTop = cardRect.top + scrollTop - (lastTransformsRef.current.get(i)?.translateY || 0)

      const triggerStart = cardTop - stackPositionPx - itemStackDistance * i
      const triggerEnd = cardTop - scaleEndPositionPx
      const pinStart = cardTop - stackPositionPx - itemStackDistance * i
      const pinEnd = endElementTop - containerHeight * 0.6

      // Calculate scale based on scroll progress
      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd)
      const targetScale = baseScale + i * itemScale
      const scale = 1 - scaleProgress * (1 - targetScale)

      // Calculate brightness - cards further back get darker
      let brightness = 100
      let topCardIndex = 0
      for (let j = 0; j < cardsRef.current.length; j++) {
        const jCard = cardsRef.current[j]
        if (!jCard) continue
        const jCardTop =
          jCard.getBoundingClientRect().top + scrollTop - (lastTransformsRef.current.get(j)?.translateY || 0)
        const jTriggerStart = jCardTop - stackPositionPx - itemStackDistance * j
        if (scrollTop >= jTriggerStart) {
          topCardIndex = j
        }
      }
      if (i < topCardIndex) {
        const depthInStack = topCardIndex - i
        brightness = Math.max(50, 100 - depthInStack * 15)
      }

      // Calculate translateY for pinning effect
      let translateY = 0
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd

      if (isPinned) {
        translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        brightness: Math.round(brightness),
      }

      const lastTransform = lastTransformsRef.current.get(i)
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.5 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.brightness - newTransform.brightness) > 1

      if (hasChanged) {
        card.style.transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale})`
        card.style.filter = `brightness(${newTransform.brightness}%)`
        lastTransformsRef.current.set(i, newTransform)
      }
    })
  }, [itemScale, itemStackDistance, stackPosition, scaleEndPosition, baseScale, calculateProgress, parsePercentage])

  const handleScroll = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
    }
    rafRef.current = requestAnimationFrame(updateCardTransforms)
  }, [updateCardTransforms])

  useLayoutEffect(() => {
    if (!containerRef.current) return

    // Get all cards
    const cards = Array.from(containerRef.current.querySelectorAll(".scroll-stack-card")) as HTMLElement[]
    cardsRef.current = cards

    // Initialize card styles
    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`
      }
      card.style.willChange = "transform, filter"
      card.style.transformOrigin = "top center"
      card.style.backfaceVisibility = "hidden"
      card.style.transform = "translate3d(0, 0, 0)"
    })

    // Initial update
    updateCardTransforms()

    // Listen to scroll events
    window.addEventListener("scroll", handleScroll, { passive: true })

    // Also listen to Lenis scroll if available
    const lenis = (window as any).lenis
    if (lenis) {
      lenis.on("scroll", handleScroll)
    }

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (lenis) {
        lenis.off("scroll", handleScroll)
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      cardsRef.current = []
      lastTransformsRef.current.clear()
    }
  }, [itemDistance, updateCardTransforms, handleScroll])

  return (
    <div ref={containerRef} className={`relative w-full ${className}`.trim()}>
      <div className="scroll-stack-inner px-4 md:px-8 pb-[30vh]">
        {children}
        {/* Spacer so the last pin can release cleanly */}
        <div className="scroll-stack-end w-full h-px" />
      </div>
    </div>
  )
}

export default ScrollStack

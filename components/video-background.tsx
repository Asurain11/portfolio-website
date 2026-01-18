"use client"

import { useEffect, useRef } from "react"

interface VideoBackgroundProps {
  className?: string
  overlay?: boolean
  overlayOpacity?: number
}

export default function VideoBackground({ 
  className = "", 
  overlay = true, 
  overlayOpacity = 0.7 
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Ensure video plays on load
    const playVideo = async () => {
      try {
        await video.play()
      } catch (error) {
        console.log("Video autoplay failed:", error)
      }
    }

    // Set up video properties
    video.muted = true
    video.loop = true
    video.playsInline = true
    
    playVideo()

    // Handle visibility change to pause/resume video
    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause()
      } else {
        playVideo()
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden ${className}`}>
      {/* Video Element */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="auto"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23000000'/%3E%3Cstop offset='50%25' style='stop-color:%231a1a2e'/%3E%3Cstop offset='100%25' style='stop-color:%2316213e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23bg)'/%3E%3C/svg%3E"
      >
        <source src="/bg_vid.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e]" />
      </video>

      {/* Overlay for better text readability */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-black pointer-events-none"
          style={{ opacity: overlayOpacity }}
        />
      )}

      {/* Additional gradient overlays for better content visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}
"use client"

import SmoothScroll from "@/components/smooth-scroll"
import Navigation from "@/components/navigation"
import ScrollToTop from "@/components/scroll-to-top"
import DotGrid from "@/components/dot-grid"
import ScrollReveal from "@/components/scroll-reveal"
import Link from "next/link"

export default function Home() {
  return (
    <SmoothScroll>
      <Navigation />
      <ScrollToTop />
      <main>
        {/* Hero Section - Single focused branding entry */}
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]">
          <div className="absolute inset-0">
            <DotGrid
              dotSize={10}
              gap={15}
              baseColor="#5227FF"
              activeColor="#FF9FFC"
              proximity={120}
              shockRadius={250}
              shockStrength={5}
              resistance={750}
              returnDuration={1.5}
            />
          </div>

          {/* Vignette effects */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 via-20% to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/40 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/50 via-transparent to-[#0a0a0f]/50 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 30%, rgba(10, 10, 15, 0.4) 70%, rgba(10, 10, 15, 0.8) 100%)",
            }}
          />

          <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
            <ScrollReveal delay={0.2}>
              <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/60 mb-4 sm:mb-6">
                Web Designer & Front-End Developer
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4} rotate>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 leading-tight">
                Abhijit Surain
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2">
                I transform your vision into premium digital experiences that captivate audiences and drive results
                through cutting-edge design and development.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.8}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/work"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform duration-300 text-center"
                >
                  View My Work
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-all duration-300 text-center"
                >
                  Get in Touch
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </SmoothScroll>
  )
}

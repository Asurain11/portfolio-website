"use client"

import DotGrid from "@/components/dot-grid"
import ScrollReveal from "@/components/scroll-reveal"

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]">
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

      {/* Bottom vignette - strong fade to background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 via-20% to-transparent pointer-events-none" />

      {/* Top subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/40 via-transparent to-transparent pointer-events-none" />

      {/* Side vignettes for cinematic effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/50 via-transparent to-[#0a0a0f]/50 pointer-events-none" />

      {/* Radial vignette from edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10, 10, 15, 0.4) 70%, rgba(10, 10, 15, 0.8) 100%)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]/80 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <ScrollReveal delay={0.2}>
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-white/60 mb-6">
            Web Designer & Front-End Developer
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4} rotate>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">Abhijit Surain</h1>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            Crafting premium interactive web experiences with advanced motion design, parallax effects, and elite
            front-end craftsmanship.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.8}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

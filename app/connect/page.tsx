"use client"

import SmoothScroll from "@/components/smooth-scroll"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import VideoBackground from "@/components/video-background"
import Link from "next/link"

const testimonials = [
  {
    quote:
      "Abhijit transformed our outdated website into a conversion machine. Within two months, our leads increased by 127%. His attention to detail and understanding of user behavior is exceptional.",
    author: "Sarah Chen",
    role: "CEO, TechStart Solutions",
    result: "127% increase in leads",
  },
  {
    quote:
      "Working with Abhijit was a game-changer for our brand. He didn't just build a website—he created an experience that perfectly captures who we are. Our clients consistently compliment our digital presence.",
    author: "Michael Roberts",
    role: "Founder, Apex Consulting",
    result: "4.9/5 client satisfaction",
  },
  {
    quote:
      "The dashboard Abhijit built for us reduced our reporting time by half. His unique combination of data analytics and design skills delivered exactly what we needed—and then some.",
    author: "Priya Sharma",
    role: "Operations Director, DataFlow Inc",
    result: "50% reduction in reporting time",
  },
]

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/abhijitsurain",
    description: "Professional network and updates",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/abhijitsurain",
    description: "Open source projects and code",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:contact@abhijitsurain.com",
    description: "Direct communication",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
]

export default function ConnectPage() {
  return (
    <div className="relative">
      <VideoBackground />
      <div className="relative z-10">
        <SmoothScroll>
          <Navigation />
          <ScrollToTop />
          <PageTransition>
            <main className="pt-16 sm:pt-20">
              {/* Testimonials Section */}
              <section id="testimonials" className="py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">
                  Testimonials
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-center">
                  Client Success Stories
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Don&apos;t just take my word for it—hear what clients say about working together
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {testimonials.map((testimonial, index) => (
                  <ScrollReveal key={testimonial.author} delay={0.2 + index * 0.1}>
                    <div className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border h-full flex flex-col">
                      <div className="text-3xl sm:text-4xl text-[#5227FF] mb-4 sm:mb-6">&ldquo;</div>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6 flex-grow">{testimonial.quote}</p>
                      <div className="border-t border-border pt-4 sm:pt-6">
                        <p className="font-semibold text-foreground text-sm sm:text-base">{testimonial.author}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-2">{testimonial.role}</p>
                        <p className="text-xs sm:text-sm text-[#FF9FFC] font-medium">{testimonial.result}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* Social Links Section */}
          <section id="social" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Connect</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-center">
                  Let&apos;s Stay in Touch
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Connect with me on your preferred platform or drop a direct message
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {socialLinks.map((link, index) => (
                  <ScrollReveal key={link.name} delay={0.2 + index * 0.1}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="p-6 rounded-xl sm:rounded-2xl bg-card border border-border hover:border-[#5227FF]/30 transition-all duration-300 group flex flex-col items-center text-center"
                    >
                      <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-muted flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#5227FF]/10 transition-colors text-muted-foreground group-hover:text-[#5227FF]">
                        {link.icon}
                      </div>
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-[#FF9FFC] transition-colors text-sm sm:text-base">
                        {link.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">{link.description}</p>
                    </a>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.5}>
                <div className="text-center mt-8 sm:mt-12">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-lg shadow-[#5227FF]/25 text-sm sm:text-base"
                  >
                    Start a Conversation
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* Legal Section */}
          <section id="legal" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Legal</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-8 sm:mb-12 text-center">Terms & Policies</h2>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                <ScrollReveal delay={0.2}>
                  <div className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Privacy Policy</h3>
                    <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                      Your privacy is important. I collect only essential information needed to provide services and
                      improve your experience. Data is never sold or shared with third parties without consent.
                    </p>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                      <li>• Data collection is minimal and transparent</li>
                      <li>• Secure handling of all personal information</li>
                      <li>• No third-party data selling</li>
                      <li>• Right to request data deletion</li>
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Terms of Service</h3>
                    <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                      By engaging my services, you agree to professional terms ensuring a smooth working relationship.
                      Clear communication and mutual respect are foundational to every project.
                    </p>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                      <li>• Clear project scope and deliverables</li>
                      <li>• Defined revision and feedback process</li>
                      <li>• Payment terms and milestones</li>
                      <li>• Intellectual property transfer upon completion</li>
                    </ul>
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal delay={0.4}>
                <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-muted/50 text-center">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    © 2025 Abhijit Surain. All rights reserved. Built with passion in India.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </main>
        <Footer />
      </PageTransition>
    </SmoothScroll>
      </div>
    </div>
  )
}

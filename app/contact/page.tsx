"use client"

import type React from "react"

import { useState } from "react"
import SmoothScroll from "@/components/smooth-scroll"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import VideoBackground from "@/components/video-background"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="relative">
      <VideoBackground />
      <div className="relative z-10">
        <SmoothScroll>
          <Navigation />
          <ScrollToTop />
          <PageTransition>
            <main className="pt-16 sm:pt-20 min-h-screen">
              <section className="py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Contact</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-center">
                  Let&apos;s Build Something{" "}
                  <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
                    Amazing
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Ready to transform your digital presence? Share your vision and let&apos;s discuss how we can bring it
                  to life.
                </p>
              </ScrollReveal>

              <div className="grid lg:grid-cols-5 gap-8 sm:gap-12">
                {/* Contact Info */}
                <div className="lg:col-span-2">
                  <ScrollReveal delay={0.2}>
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">Email</h3>
                        <a
                          href="mailto:contact@abhijitsurain.com"
                          className="text-sm sm:text-base text-muted-foreground hover:text-[#FF9FFC] transition-colors break-all"
                        >
                          contact@abhijitsurain.com
                        </a>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">Response Time</h3>
                        <p className="text-sm sm:text-base text-muted-foreground">Usually within 24-48 hours</p>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">Location</h3>
                        <p className="text-sm sm:text-base text-muted-foreground">India (Working globally)</p>
                      </div>

                      <div className="pt-4 border-t border-border">
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">Prefer a call?</h3>
                        <a
                          href="https://calendly.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-border rounded-full text-foreground hover:bg-muted transition-colors text-sm sm:text-base"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          Schedule a Call
                        </a>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-3">
                  <ScrollReveal delay={0.3}>
                    {submitted ? (
                      <div className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border text-center">
                        <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] flex items-center justify-center mx-auto mb-4 sm:mb-6">
                          <svg className="w-6 sm:w-8 h-6 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">Message Sent!</h3>
                        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                          Thank you for reaching out. I&apos;ll get back to you within 24-48 hours.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="text-[#5227FF] hover:text-[#FF9FFC] transition-colors text-sm sm:text-base"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#5227FF]/50 focus:border-[#5227FF] transition-all text-sm sm:text-base"
                            placeholder="Your name"
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#5227FF]/50 focus:border-[#5227FF] transition-all text-sm sm:text-base"
                            placeholder="your@email.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                            Message
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#5227FF]/50 focus:border-[#5227FF] transition-all resize-none text-sm sm:text-base"
                            placeholder="Tell me about your project..."
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white rounded-full font-medium hover:scale-[1.02] transition-transform duration-300 shadow-lg shadow-[#5227FF]/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <svg className="animate-spin w-4 sm:w-5 h-4 sm:h-5" fill="none" viewBox="0 0 24 24">
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                              Sending...
                            </span>
                          ) : (
                            "Send Message"
                          )}
                        </button>
                      </form>
                    )}
                  </ScrollReveal>
                </div>
              </div>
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

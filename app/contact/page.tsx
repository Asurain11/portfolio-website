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
  const [error, setError] = useState("")

  // Track page view
  useState(() => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "contact_form_view",
        page: "/contact",
        visitorId: `visitor-${Date.now()}`,
      }),
    }).catch(() => {})
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    // Track form submission attempt
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "contact_form_submit",
        page: "/contact",
      }),
    }).catch(() => {})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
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
                
                {/* Backend Status Indicator */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400 font-medium">Backend Active</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs text-blue-400 font-medium">✉️ Auto-Reply Enabled</span>
                  </div>
                </div>
              </ScrollReveal>

              <div className="grid lg:grid-cols-5 gap-8 sm:gap-12">
                {/* Contact Info */}
                <div className="lg:col-span-2">
                  <ScrollReveal delay={0.2}>
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">Email</h3>
                        <a
                          href="mailto:abhifreelance121@gmail.com"
                          className="text-sm sm:text-base text-muted-foreground hover:text-[#FF9FFC] transition-colors break-all"
                        >
                          abhifreelance121@gmail.com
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
                        <div className="flex flex-col gap-3">
                          <a
                            href="https://calendly.com/abhijitsurain"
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
                          <a
                            href="https://wa.me/917595946055"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-border rounded-full text-foreground hover:bg-muted transition-colors text-sm sm:text-base"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp Call
                          </a>
                        </div>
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
                        {error && (
                          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                            {error}
                          </div>
                        )}
                        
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

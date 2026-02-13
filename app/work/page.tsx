"use client"

import SmoothScroll from "@/components/smooth-scroll"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack"
import VideoBackground from "@/components/video-background"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "E-Commerce Analytics Dashboard",
    category: "Data Visualization",
    problem: "Client struggled to understand complex sales data across multiple channels",
    solution: "Built an interactive real-time dashboard combining React with D3.js visualizations",
    technology: ["React", "TypeScript", "D3.js", "Tailwind CSS", "Node.js"],
    result: "35% faster decision-making, 50% reduction in reporting time",
    gradient: "from-[#FF9FFC] to-[#EC4899]",
  },
  {
    title: "SaaS Landing Page Redesign",
    category: "Web Design & Development",
    problem: "Low conversion rates and high bounce rates on existing marketing site",
    solution: "Complete redesign with motion design, optimized UX flow, and A/B tested CTAs",
    technology: ["Next.js", "GSAP", "Tailwind CSS", "Vercel Analytics"],
    result: "127% increase in conversions, 40% reduction in bounce rate",
    gradient: "from-[#5227FF] to-[#8B5CF6]",
  },
  {
    title: "Healthcare Provider Portal",
    category: "Web Application",
    problem: "Outdated patient management system with poor user experience",
    solution: "Modern responsive portal with intuitive navigation and real-time updates",
    technology: ["React", "TypeScript", "Firebase", "Material UI"],
    result: "60% improvement in staff efficiency, 90% positive user feedback",
    gradient: "from-[#EC4899] to-[#5227FF]",
  },
  {
    title: "Financial Services Website",
    category: "Corporate Website",
    problem: "Needed to establish trust and credibility with high-net-worth clients",
    solution: "Premium website with sophisticated animations and secure client portal",
    technology: ["Next.js", "Framer Motion", "Supabase", "Stripe"],
    result: "200% increase in qualified leads, 4.9/5 client satisfaction",
    gradient: "from-[#8B5CF6] to-[#FF9FFC]",
  },
]

const services = [
  {
    title: "Premium Portfolio Websites",
    description: "Stunning personal brands that showcase your work and attract opportunities",
    features: ["Custom design", "Motion animations", "SEO optimized", "Mobile-first"],
    icon: "✦",
  },
  {
    title: "Interactive Landing Pages",
    description: "High-converting pages designed to capture leads and drive action",
    features: ["A/B testing ready", "Analytics integration", "Fast loading", "Conversion focused"],
    icon: "◆",
  },
  {
    title: "Frontend Animation & Performance",
    description: "Smooth, cinematic interactions that elevate user experience",
    features: ["GSAP animations", "Micro-interactions", "60fps performance", "Accessibility"],
    icon: "●",
  },
  {
    title: "UI to Code Implementation",
    description: "Pixel-perfect translation of designs into production-ready code",
    features: ["Figma to code", "Design systems", "Component libraries", "Documentation"],
    icon: "◇",
  },
]

const process = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into your goals, audience, and competitive landscape to build a strategic foundation that drives results.",
    duration: "1-2 days",
    deliverables: ["Project brief", "User personas", "Competitive analysis", "Technical requirements"],
    tools: ["Figma", "Miro", "Analytics"],
  },
  {
    step: "02",
    title: "Design & Prototyping",
    description: "Creating visual concepts, wireframes, and interactive prototypes that align with your brand and delight users.",
    duration: "3-5 days",
    deliverables: ["Wireframes", "Visual designs", "Interactive prototype", "Design system"],
    tools: ["Figma", "Adobe Creative Suite", "Principle"],
  },
  {
    step: "03",
    title: "Development & Integration",
    description: "Building your project with clean, scalable code, modern frameworks, and seamless third-party integrations.",
    duration: "5-10 days",
    deliverables: ["Frontend code", "Backend setup", "API integrations", "Database design"],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    step: "04",
    title: "Testing & Optimization",
    description: "Rigorous testing across devices and browsers, performance optimization, and quality assurance for flawless execution.",
    duration: "2-3 days",
    deliverables: ["Cross-browser testing", "Performance audit", "SEO optimization", "Accessibility check"],
    tools: ["Lighthouse", "BrowserStack", "Jest", "Cypress"],
  },
  {
    step: "05",
    title: "Launch & Support",
    description: "Deployment to production with monitoring, comprehensive documentation, and ongoing support to ensure success.",
    duration: "1 day",
    deliverables: ["Live deployment", "Documentation", "Training materials", "Support plan"],
    tools: ["Vercel", "GitHub", "Analytics", "Monitoring"],
  },
]

const pricing = [
  {
    name: "Starter",
    price: "$799",
    description: "Perfect for personal brands and small businesses starting their digital presence",
    features: [
      "Custom 3-5 page website",
      "Mobile responsive design",
      "Modern UI/UX design",
      "Contact form integration",
      "Basic SEO setup",
      "2 rounds of revisions",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$1,499",
    description: "Ideal for growing businesses that need a competitive edge online",
    features: [
      "Custom 5-10 page website",
      "Advanced responsive design",
      "Database integration (Firebase/Supabase)",
      "Analytics dashboard (Tableau/Power BI)",
      "REST API integration",
      "3 rounds of revisions",
      "30 days support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Comprehensive solutions for established businesses with complex requirements",
    features: [
      "Unlimited pages",
      "Custom web application",
      "Advanced database integration",
      "Data visualization dashboards",
      "AI-assisted development",
      "Priority support",
      "Ongoing maintenance",
    ],
    popular: false,
  },
]

export default function WorkPage() {
  return (
    <div className="relative">
      <VideoBackground />
      <div className="relative z-10">
        <SmoothScroll>
          <Navigation />
          <ScrollToTop />
          <PageTransition>
            <main className="pt-16 sm:pt-20">
              {/* Projects Section */}
              <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Portfolio</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-center">
                  Featured Projects
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Real results for real clients—each project showcases the problem, solution, and measurable impact
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {projects.map((project, index) => (
                  <ScrollReveal key={project.title} delay={0.2 + index * 0.1}>
                    <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-card border border-border hover:border-transparent transition-all duration-500 h-full">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      />
                      <div className="p-6 sm:p-8 relative z-10 flex flex-col h-full">
                        <p className="text-xs sm:text-sm text-muted-foreground mb-2">{project.category}</p>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 group-hover:text-[#FF9FFC] transition-colors duration-300">
                          {project.title}
                        </h3>

                        <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 flex-grow">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Challenge</p>
                            <p className="text-sm text-muted-foreground">{project.problem}</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Solution</p>
                            <p className="text-sm text-muted-foreground">{project.solution}</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-[#FF9FFC] mb-1">Result</p>
                            <p className="text-sm text-foreground font-medium">{project.result}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto">
                          {project.technology.map((tag) => (
                            <span key={tag} className="px-2.5 sm:px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Services</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-center">What I Offer</h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Specialized services designed to elevate your digital presence and drive business growth
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {services.map((service, index) => (
                  <ScrollReveal key={service.title} delay={0.2 + index * 0.1}>
                    <div className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border hover:border-[#5227FF]/30 transition-all duration-500 group h-full">
                      <span className="text-3xl sm:text-4xl mb-4 sm:mb-6 block">{service.icon}</span>
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 group-hover:text-[#FF9FFC] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-[#5227FF] flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section id="process" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="w-full">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Process</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-center">How I Work</h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  A proven workflow that ensures quality, transparency, and results
                </p>
              </ScrollReveal>

              <ScrollStack
                className="w-full"
                itemDistance={40}
                itemScale={0.02}
                itemStackDistance={15}
                stackPosition="20%"
                scaleEndPosition="15%"
                baseScale={0.92}
              >
                {process.map((step, index) => (
                  <ScrollStackItem
                    key={step.step}
                    itemClassName={`
                      ${index === 0 ? "bg-gradient-to-br from-[#FF9FFC] via-[#FF6B9D] to-[#EC4899]" : ""}
                      ${index === 1 ? "bg-gradient-to-br from-[#5227FF] via-[#6B4CE6] to-[#8B5CF6]" : ""}
                      ${index === 2 ? "bg-gradient-to-br from-[#EC4899] via-[#9333EA] to-[#5227FF]" : ""}
                      ${index === 3 ? "bg-gradient-to-br from-[#8B5CF6] via-[#A855F7] to-[#FF9FFC]" : ""}
                      ${index === 4 ? "bg-gradient-to-br from-[#FF9FFC] via-[#C084FC] to-[#5227FF]" : ""}
                      text-white w-full relative !min-h-[280px] sm:!min-h-[300px] lg:!min-h-[320px] overflow-hidden group
                    `}
                  >
                    {/* Animated background elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                    </div>

                    {/* Decorative line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                    {/* Main content container */}
                    <div className="relative z-10 h-full flex p-5 sm:p-6 lg:p-8">
                      
                      {/* Left Section - Main Content */}
                      <div className="flex-1 flex flex-col justify-between pr-4 sm:pr-6">
                        
                        {/* Header with step number and title */}
                        <div className="flex items-start gap-4 sm:gap-5">
                          {/* Large Step Number */}
                          <div className="relative">
                            <span className="text-5xl sm:text-6xl lg:text-7xl font-black text-white/20 leading-none">{step.step}</span>
                            <div className="absolute inset-0 text-5xl sm:text-6xl lg:text-7xl font-black text-white/5 leading-none blur-sm">{step.step}</div>
                          </div>
                          
                          {/* Title and Duration */}
                          <div className="flex-1 pt-1">
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 leading-tight group-hover:text-white transition-colors">
                              {step.title}
                            </h3>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 group-hover:bg-white/30 transition-all duration-300">
                              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                              <span className="text-sm font-medium">{step.duration}</span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="my-4">
                          <p className="text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed">
                            {step.description}
                          </p>
                        </div>

                        {/* Tech Stack with hover effects */}
                        <div>
                          <h4 className="text-xs font-bold text-white/60 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <span className="w-4 h-px bg-white/40" />
                            Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {step.tools.map((tool, i) => (
                              <span
                                key={tool}
                                className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-white/15 hover:bg-white/30 rounded-lg backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 cursor-default"
                                style={{ animationDelay: `${i * 100}ms` }}
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Section - Percentage & Deliverables */}
                      <div className="w-44 sm:w-52 lg:w-60 flex flex-col border-l border-white/20 pl-4 sm:pl-6">
                        
                        {/* Eye-catching Percentage */}
                        <div className="text-center mb-4">
                          <div className="relative inline-block">
                            <span className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                              {Math.round(((index + 1) / process.length) * 100)}%
                            </span>
                            <div className="absolute -inset-2 bg-white/10 rounded-full blur-xl -z-10 group-hover:bg-white/20 transition-all duration-500" />
                          </div>
                          <div className="text-xs font-bold text-white/60 uppercase tracking-widest mt-1">
                            Complete
                          </div>
                        </div>

                        {/* Deliverables with animated bullets */}
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-white/60 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <span className="w-4 h-px bg-white/40" />
                            Deliverables
                          </h4>
                          <ul className="space-y-2">
                            {step.deliverables.map((deliverable, i) => (
                              <li 
                                key={i} 
                                className="flex items-start gap-2 text-xs sm:text-sm text-white/85 group/item hover:text-white transition-colors duration-200"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-white/50 group-hover/item:bg-white group-hover/item:scale-125 flex-shrink-0 mt-1.5 transition-all duration-200" />
                                <span className="leading-tight">{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Bottom decorative line */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </ScrollStackItem>
                ))}
              </ScrollStack>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="pricing" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Pricing</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-center">Investment Options</h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  Transparent pricing for premium quality work—choose the package that fits your needs
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {pricing.map((plan, index) => (
                  <ScrollReveal key={plan.name} delay={0.2 + index * 0.1}>
                    <div
                      className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl h-full flex flex-col ${
                        plan.popular
                          ? "bg-gradient-to-br from-[#5227FF] to-[#8B5CF6] text-white"
                          : "bg-card border border-border"
                      }`}
                    >
                      {plan.popular && (
                        <span className="text-xs uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full w-fit mb-4">
                          Most Popular
                        </span>
                      )}
                      <h3 className={`text-lg sm:text-xl font-semibold mb-2 ${plan.popular ? "text-white" : "text-foreground"}`}>
                        {plan.name}
                      </h3>
                      <p className={`text-3xl sm:text-4xl font-bold mb-4 ${plan.popular ? "text-white" : "text-foreground"}`}>
                        {plan.price}
                      </p>
                      <p className={`text-sm mb-4 sm:mb-6 ${plan.popular ? "text-white/80" : "text-muted-foreground"}`}>
                        {plan.description}
                      </p>
                      <ul className="space-y-2 sm:space-y-3 flex-grow">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-2 text-sm ${
                              plan.popular ? "text-white/90" : "text-muted-foreground"
                            }`}
                          >
                            <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? "text-white" : "text-[#5227FF]"}`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/contact"
                        className={`mt-6 sm:mt-8 px-6 py-3 rounded-full font-medium text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                          plan.popular
                            ? "bg-white text-[#5227FF] hover:bg-white/90"
                            : "bg-foreground text-background hover:opacity-90"
                        }`}
                      >
                        Get Started <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </ScrollReveal>
                ))}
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

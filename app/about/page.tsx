"use client"

import SmoothScroll from "@/components/smooth-scroll"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import PageTransition from "@/components/page-transition"
import ScrollReveal from "@/components/scroll-reveal"
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack"
import VideoBackground from "@/components/video-background"

const skills = [
  {
    category: "Frontend & Motion",
    items: ["React", "Next.js", "TypeScript", "GSAP", "Framer Motion", "CSS Animations"],
    color: "#FF9FFC",
    description: "Building fluid interfaces with cinematic motion design",
  },
  {
    category: "Performance & Responsiveness",
    items: ["Core Web Vitals", "Lazy Loading", "Code Splitting", "Mobile-First", "Accessibility"],
    color: "#5227FF",
    description: "Optimized experiences that work flawlessly on every device",
  },
  {
    category: "Data & Analytics",
    items: ["Python", "SQL", "Tableau", "Power BI", "Google Analytics", "Data Visualization"],
    color: "#8B5CF6",
    description: "Turning complex data into actionable insights",
  },
  {
    category: "Tools & Platforms",
    items: ["Figma", "VS Code", "Git", "Vercel", "Firebase", "Supabase"],
    color: "#EC4899",
    description: "Modern tooling for efficient development workflows",
  },
]

const experiences = [
  {
    title: "Web Designer",
    company: "Webbsky Technology",
    period: "2024 - Present",
    description:
      "Leading design and development of premium client websites, increasing client engagement by 40% through strategic UX improvements and modern front-end implementations.",
    highlights: ["Premium Web Design", "Client Projects", "Motion Design", "Team Leadership"],
    gradient: "from-[#FF6B6B] via-[#FF8E53] to-[#FEC89A]",
  },
  {
    title: "Freelance Developer",
    company: "Self-Employed",
    period: "2023 - Present",
    description:
      "Delivered 15+ custom web solutions for clients across industries, specializing in responsive design and interactive data dashboards that drive business decisions.",
    highlights: ["Custom Development", "Client Relations", "Data Dashboards", "Performance Optimization"],
    gradient: "from-[#667EEA] via-[#764BA2] to-[#F093FB]",
  },
  {
    title: "Data Analyst",
    company: "Various Projects",
    period: "2022 - 2023",
    description:
      "Analyzed datasets for multiple organizations, delivering insights that improved operational efficiency by 25% through custom Tableau and Power BI dashboards.",
    highlights: ["Data Analysis", "Business Intelligence", "Reporting Automation", "Stakeholder Communication"],
    gradient: "from-[#11998E] via-[#38EF7D] to-[#B4F8C8]",
  },
]

export default function AboutPage() {
  return (
    <div className="relative">
      <VideoBackground />
      <div className="relative z-10">
        <SmoothScroll>
          <Navigation />
          <ScrollToTop />
          <PageTransition>
            <main className="pt-16 sm:pt-20">
              {/* Bio Section */}
              <section id="bio" className="py-12 sm:py-16 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-center">
                <div>
                  <ScrollReveal>
                    <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">About Me</p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.1}>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 sm:mb-8 leading-tight">
                      I Build Digital Experiences That{" "}
                      <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
                        Convert
                      </span>
                    </h1>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
                      I partner with ambitious businesses and startups to create websites that don&apos;t just look
                      stunning—they deliver measurable results. My unique blend of data analytics and design thinking
                      means every pixel serves a purpose.
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.3}>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
                      Based in India and working globally, I bring 3+ years of experience transforming complex business
                      requirements into intuitive, high-performing digital solutions.
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.4}>
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                      Currently at Webbsky Technology, I lead web design initiatives that have helped clients increase
                      their online engagement by an average of 40%.
                    </p>
                  </ScrollReveal>
                </div>

                <div className="relative">
                  <ScrollReveal delay={0.5}>
                    <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#FF9FFC]/20 to-[#5227FF]/20 p-6 sm:p-8">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF9FFC]/10 to-[#5227FF]/10" />
                      <div className="relative h-full flex flex-col justify-center">
                        <div className="space-y-6 sm:space-y-8">
                          <div>
                            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-1 sm:mb-2">40%</p>
                            <p className="text-sm sm:text-base text-muted-foreground">Average engagement increase</p>
                          </div>
                          <div>
                            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-1 sm:mb-2">15+</p>
                            <p className="text-sm sm:text-base text-muted-foreground">Projects delivered</p>
                          </div>
                          <div>
                            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-1 sm:mb-2">3+</p>
                            <p className="text-sm sm:text-base text-muted-foreground">Years of experience</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-12 sm:py-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Expertise</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-center">
                  Skills & Technologies
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="text-base sm:text-lg text-muted-foreground text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
                  A comprehensive toolkit refined through years of professional experience
                </p>
              </ScrollReveal>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                {skills.map((skill, index) => (
                  <ScrollReveal key={skill.category} delay={0.2 + index * 0.1}>
                    <div
                      className="p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-card border border-border hover:border-transparent transition-all duration-500 group h-full"
                      style={{ ["--skill-color" as string]: skill.color }}
                    >
                      <div
                        className="w-10 sm:w-12 h-1 rounded-full mb-4 sm:mb-6 transition-all duration-500 group-hover:w-16 sm:group-hover:w-20"
                        style={{ backgroundColor: skill.color }}
                      />
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">{skill.category}</h3>
                      <p className="text-sm text-muted-foreground mb-4 sm:mb-6">{skill.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {skill.items.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 sm:px-3 py-1 text-xs sm:text-sm rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors duration-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">Career</p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 sm:mb-8 text-center">
                  Professional{" "}
                  <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
                    Experience
                  </span>
                </h2>
              </ScrollReveal>

              <ScrollStack
                useWindowScroll={true}
                itemDistance={80}
                itemScale={0.03}
                itemStackDistance={20}
                stackPosition="30%"
                baseScale={0.9}
                blurAmount={3}
              >
                {experiences.map((exp) => (
                  <ScrollStackItem key={exp.title} itemClassName={`bg-gradient-to-br ${exp.gradient}`}>
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-lg">{exp.title}</h3>
                          <p className="text-lg md:text-xl text-white/90 font-medium">{exp.company}</p>
                        </div>
                        <span className="text-sm font-semibold text-white bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full w-fit border border-white/30 shadow-lg">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-white/90 leading-relaxed mb-8 text-base md:text-lg max-w-2xl">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {exp.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-4 py-2 text-sm font-medium rounded-full bg-white/25 text-white border border-white/30 backdrop-blur-sm shadow-md hover:bg-white/40 hover:scale-105 transition-all duration-300 cursor-default"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollStackItem>
                ))}
              </ScrollStack>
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

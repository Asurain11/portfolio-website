"use client"

import ScrollReveal from "@/components/scroll-reveal"

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <ScrollReveal>
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">About Me</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                Bridging Data & Design
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I&apos;m a Web Designer and Front-End Developer based in India, with a unique background combining Data
                Analytics and Web Development. This dual expertise allows me to create data-driven, user-centric digital
                experiences.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently at Webbsky Technology, I leverage AI-assisted tools and modern frameworks to build responsive websites and interactive data dashboards that help businesses make informed decisions.
              </p>
            </ScrollReveal>
          </div>

          <div className="relative">
            <ScrollReveal delay={0.4}>
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#FF9FFC]/20 to-[#5227FF]/20 p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF9FFC]/10 to-[#5227FF]/10" />
                <div className="relative h-full flex flex-col justify-center">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-[#FF9FFC]" />
                      <span className="text-foreground font-medium">Web Designer</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-[#5227FF]" />
                      <span className="text-foreground font-medium">Front-End Developer</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF]" />
                      <span className="text-foreground font-medium">Data Analytics</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

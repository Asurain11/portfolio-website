"use client"

import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack"
import ScrollReveal from "@/components/scroll-reveal"

const experiences = [
  {
    title: "Web Designer",
    company: "Webbsky Technology",
    period: "Present",
    description:
      "Leading web design initiatives, creating premium interactive experiences with advanced motion design and modern front-end technologies.",
    highlights: ["UI/UX Design", "React Development", "Motion Design", "Client Projects"],
    gradient: "from-[#FF6B6B] via-[#FF8E53] to-[#FEC89A]",
  },
  {
    title: "Front-End Developer",
    company: "Freelance",
    period: "Ongoing",
    description:
      "Building custom web solutions for clients, specializing in responsive design and data visualization dashboards.",
    highlights: ["Custom Websites", "Data Dashboards", "Performance Optimization"],
    gradient: "from-[#667EEA] via-[#764BA2] to-[#F093FB]",
  },
  {
    title: "Data Analyst",
    company: "Various Projects",
    period: "Previous",
    description:
      "Analyzed complex datasets to derive actionable insights, creating visualizations in Tableau and Power BI.",
    highlights: ["Data Analysis", "Tableau", "Power BI", "SQL"],
    gradient: "from-[#11998E] via-[#38EF7D] to-[#B4F8C8]",
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 text-center">Career</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 text-center">
            My{" "}
            <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </ScrollReveal>

        <ScrollStack itemStackDistance={30}>
          {experiences.map((exp, index) => (
            <ScrollStackItem
              key={exp.title}
              itemClassName={`bg-gradient-to-br ${exp.gradient}`}
              index={index}
              total={experiences.length}
              progress={null as any}
              itemStackDistance={30}
            >
              {/* Decorative blur orbs */}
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

                <p className="text-white/90 leading-relaxed mb-8 text-base md:text-lg max-w-2xl">{exp.description}</p>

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
  )
}

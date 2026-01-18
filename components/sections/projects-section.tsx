"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack"

const projects = [
  {
    title: "Interactive Dashboard",
    category: "Data Visualization",
    description: "Real-time analytics dashboard with advanced data visualization using React and D3.js",
    tags: ["React", "TypeScript", "D3.js", "Tailwind"],
    gradient: "from-[#FF9FFC] to-[#EC4899]",
    bgColor: "bg-gradient-to-br from-[#1a1025] to-[#2d1f3d]",
  },
  {
    title: "E-commerce Platform",
    category: "Web Development",
    description: "Full-featured e-commerce solution with modern UI/UX and seamless checkout experience",
    tags: ["Next.js", "React", "Stripe", "Tailwind"],
    gradient: "from-[#5227FF] to-[#8B5CF6]",
    bgColor: "bg-gradient-to-br from-[#0f1629] to-[#1a2744]",
  },
  {
    title: "Portfolio Website",
    category: "Design & Development",
    description: "Premium portfolio with advanced animations, parallax effects, and WebGL backgrounds",
    tags: ["React", "GSAP", "OGL", "Lenis"],
    gradient: "from-[#EC4899] to-[#5227FF]",
    bgColor: "bg-gradient-to-br from-[#1f0a1a] to-[#2a1f3d]",
  },
  {
    title: "Analytics Report Tool",
    category: "Data Analytics",
    description: "Automated reporting tool that generates insights from complex datasets",
    tags: ["Python", "SQL", "Tableau", "Power BI"],
    gradient: "from-[#8B5CF6] to-[#FF9FFC]",
    bgColor: "bg-gradient-to-br from-[#150f29] to-[#251a3d]",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-32 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 text-center">Portfolio</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">Featured Projects</h2>
        </ScrollReveal>

        <ScrollStack
          itemDistance={80}
          itemStackDistance={25}
          itemScale={0.02}
          baseScale={0.88}
          stackPosition="20%"
          scaleEndPosition="15%"
        >
          {projects.map((project) => (
            <ScrollStackItem key={project.title} itemClassName={`${project.bgColor} border border-white/10`}>
              <div className="h-full flex flex-col justify-between">
                <div>
                  <p className="text-sm text-white/60 mb-2">{project.category}</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{project.title}</h3>
                  <p className="text-white/70 leading-relaxed mb-6 max-w-2xl">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-white/10 text-white/80 backdrop-blur-sm"
                    >
                      {tag}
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

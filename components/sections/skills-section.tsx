"use client"

import ScrollReveal from "@/components/scroll-reveal"

const skills = [
  {
    category: "Front-End",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React"],
    color: "#FF9FFC",
  },
  {
    category: "Data & Analytics",
    items: ["Python", "SQL", "Tableau", "Power BI", "Excel"],
    color: "#5227FF",
  },
  {
    category: "Design",
    items: ["UI/UX", "Responsive Design", "Data Visualization", "Motion Design"],
    color: "#8B5CF6",
  },
  {
    category: "Tools",
    items: ["Lovable.dev", "Webism AI", "Bolt.new", "Orchids AI", "Firebase Studio", "VS Code"],
    color: "#EC4899",
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 text-center">Expertise</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">Skills & Technologies</h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <ScrollReveal key={skill.category} delay={0.2 + index * 0.1}>
              <div
                className="p-8 rounded-2xl bg-card border border-border hover:border-transparent transition-all duration-500 group"
                style={{
                  ["--skill-color" as string]: skill.color,
                }}
              >
                <div
                  className="w-12 h-1 rounded-full mb-6 transition-all duration-500 group-hover:w-20"
                  style={{ backgroundColor: skill.color }}
                />
                <h3 className="text-xl font-semibold text-foreground mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors duration-300"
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
  )
}

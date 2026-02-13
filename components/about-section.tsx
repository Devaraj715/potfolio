"use client"

import { GraduationCap, Briefcase, Target } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "MCA - Shree Devi Institute of Technology, Mangalore (2025)",
  },
  {
    icon: Briefcase,
    title: "Experience",
    description:
      "Software Intern at Petrocon Engineers & Consultants (2 months)",
  },
  {
    icon: Target,
    title: "Objective",
    description:
      "Aspiring software developer aiming to build impactful AI-driven and web-based solutions.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="About Me" />

        <div className="grid gap-12 md:grid-cols-2">
          {/* Bio */}
          <div>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              I am a motivated MCA graduate with a strong foundation in
              programming, web development, and emerging technologies. My
              passion lies at the intersection of artificial intelligence and
              web applications, where I strive to create tools that make a
              real-world impact.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Currently, I am honing my skills as a Software Intern at Petrocon
              Engineers & Consultants, gaining hands-on experience in
              professional software development workflows and building
              practical solutions for real business challenges.
            </p>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="group flex gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-14 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary" />
    </div>
  )
}

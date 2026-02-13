"use client"

import Image from "next/image"
import { ArrowDown, Send } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-12 px-6 pt-24 pb-16 md:flex-row md:gap-16 md:pt-0">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary opacity-0 animate-fade-in-up">
            MCA Graduate &middot; Software Intern
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-foreground opacity-0 animate-fade-in-up text-balance sm:text-5xl lg:text-6xl [animation-delay:0.15s]">
            {"Hi, I'm "}
            <span className="text-primary">Devaraj P</span>
          </h1>
          <p className="mb-8 max-w-lg text-base leading-relaxed text-muted-foreground opacity-0 animate-fade-in-up [animation-delay:0.3s] md:text-lg">
            MCA graduate currently working as a Software Intern at Petrocon
            Engineers & Consultants. Passionate about building intelligent and
            scalable web applications using Python and modern web technologies.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-in-up [animation-delay:0.45s] md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              View Projects
              <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-all hover:border-primary/50 hover:text-primary"
            >
              Contact Me
              <Send size={16} />
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="flex-shrink-0 opacity-0 animate-fade-in [animation-delay:0.3s]">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-primary/20 blur-xl" />
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72 overflow-hidden rounded-full border-4 border-blue-500 shadow-lg">

              <Image
                src="/WhatsApp Image .jpeg"
                alt="Devaraj P - Software Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

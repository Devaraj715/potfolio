"use client"

import {
  ExternalLink,
  Heart,
  Brain,
  Activity,
  Droplets,
  Zap,
  Wind,
} from "lucide-react"

const features = [
  { icon: Heart, label: "Heart Disease" },
  { icon: Activity, label: "Diabetes" },
  { icon: Droplets, label: "Kidney Disease" },
  { icon: Zap, label: "Liver Disease" },
  { icon: Brain, label: "Stroke" },
  { icon: Wind, label: "Pneumonia" },
]

const techTags = ["Python", "Machine Learning", "AI", "Web Technologies"]

const keywords = [
  "Artificial Intelligence",
  "Machine Learning",
  "Disease Prediction",
  "Healthcare Analytics",
  "Preventive Healthcare",
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projects
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary" />
        </div>

        {/* Main project card */}
        <div className="group mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
          {/* Header */}
          <div className="border-b border-border bg-secondary/30 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-destructive" />
              <div className="h-3 w-3 rounded-full bg-chart-3" />
              <div className="h-3 w-3 rounded-full bg-chart-2" />
              <span className="ml-3 text-xs text-muted-foreground">
                healthcare-ai-app
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-2 flex items-center gap-2">
              <Brain className="text-primary" size={22} />
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                Healthcare AI Web Application
              </h3>
            </div>
            <p className="mb-1 text-sm font-medium text-primary">
              Disease Prediction Platform
            </p>

            <p className="mb-6 max-w-2xl leading-relaxed text-muted-foreground">
              An AI-powered web application for predicting diseases using
              machine learning models. The platform enables early disease
              detection and supports preventive healthcare through data-driven
              analytics.
            </p>

            {/* Prediction targets */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {features.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm text-secondary-foreground transition-colors hover:border-primary/30"
                >
                  <Icon size={16} className="text-primary" />
                  {label}
                </div>
              ))}
            </div>

            {/* Tech tags */}
            <div className="mb-6 flex flex-wrap gap-2">
              {techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Keywords */}
            <div className="mb-6 border-t border-border pt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Keywords
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {keywords.join(" \u2022 ")}
              </p>
            </div>

            {/* CTA */}
            <a
              href="https://github.com/Devaraj715"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              View on GitHub
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

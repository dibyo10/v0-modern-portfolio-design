"use client"

import { useInView } from "react-intersection-observer"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    role: "Applied AI Research Engineer Intern",
    company: "Lemnisca",
    period: "May 2026 — Present",
    location: "Bengaluru, India",
    current: true,
    highlights: [
      "Building world-model-inspired agentic systems for scientific reasoning and experimentation.",
      "Designed and implemented FermDocs — a troubleshooting engine that diagnoses experimental failures and recommends corrective actions for subsequent runs.",
      "Built an optimization-oriented reasoning system for experimental planning, combining equation discovery, mechanistic reasoning, verification, and iterative optimization.",
      "Authored a research paper accepted to CAISc 2026 on reasoning systems for industrial fermentation workflows.",
    ],
    tags: ["Agentic Systems", "World Models", "Scientific Reasoning", "Verification"],
  },
  {
    role: "Software Engineer Intern",
    company: "Neeto (BigBinary)",
    period: "Feb 2026 — Apr 2026",
    location: "Miami, FL, USA (Remote)",
    current: false,
    highlights: [
      "Built and shipped production features in a Ruby on Rails monolith.",
      "Designed REST APIs and backend logic following convention-driven architecture.",
      "Optimized PostgreSQL queries and enforced data integrity constraints.",
    ],
    tags: ["Ruby on Rails", "REST APIs", "PostgreSQL"],
  },
  {
    role: "Founding AI Engineer Intern",
    company: "HandaUncle",
    period: "Nov 2025 — Jan 2026",
    location: "Bengaluru, India",
    current: false,
    highlights: [
      "Took the product from 0→1, launching a system serving 2k+ daily active users.",
      "Built chat.handauncle.com — a multi-agent architecture handling 10k+ real user conversations.",
      "Built a RoBERTa-based pipeline to detect dissatisfaction and used DBSCAN to cluster failure patterns, improving debugging speed.",
      "Eliminated N+1 query patterns in MongoDB through batching and indexing — 65% fewer database calls, 60% lower latency under concurrent load.",
      "Introduced a deterministic calculator tool, reducing reasoning errors by 90%.",
    ],
    tags: ["Multi-Agent", "RoBERTa", "DBSCAN", "MongoDB", "0→1"],
  },
]

export default function Experience() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.05,
  })

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">01 / where I've worked</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-300">
            From founding-engineer 0→1 launches to applied AI research — shipping systems that hold up in production.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline spine */}
          <div className="absolute left-2 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-gray-700 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="relative pl-10 md:pl-14 pb-14 last:pb-0"
            >
              {/* Timeline node */}
              <div className="absolute left-0 md:left-1 top-1.5">
                <span
                  className={`block w-4 h-4 rounded-full border-2 ${
                    exp.current
                      ? "bg-primary border-primary shadow-lg shadow-primary/50 animate-pulse"
                      : "bg-gray-900 border-gray-600"
                  }`}
                />
              </div>

              <div className="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-gray-800 hover:border-primary/30 group">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-xl font-bold text-gray-100 group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-primary tracking-wider">{exp.period}</span>
                </div>
                <p className="font-mono text-sm text-gray-400 mb-4">
                  {exp.company} · {exp.location}
                </p>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-gray-300 flex items-start">
                      <span className="text-primary mr-2 mt-0.5">›</span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="bg-gray-800 text-gray-200 border-gray-700 font-mono text-xs hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

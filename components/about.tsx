"use client"

import { useInView } from "react-intersection-observer"
import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Code } from "lucide-react"
import { CodeBlock } from "@/components/code-block"
import { FloatingTech } from "@/components/floating-tech"

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="about" className="py-20 bg-gray-800/50 theme-transition relative">
      {/* Floating tech tags in background */}
      <FloatingTech />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={variants}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">00 / who I am</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-300">
            AI systems and backend engineer building reliable agentic systems under real-world constraints — with a strong focus on reliability, deterministic verification, and evidence-grounded reasoning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CodeBlock />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-4">What I Do</h3>
            <p className="text-gray-300 mb-4">
              I've shipped production software serving 2k+ daily active users and 10k+ conversations, and I design world-model-inspired reasoning systems for scientific troubleshooting and optimization.
            </p>
            <p className="text-gray-300">
              I build AI-powered systems, backend infrastructure, and tools that prioritize correctness over convenience — systems that fail predictably and recover gracefully.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={variants}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow theme-transition"
          >
            <div className="flex items-center mb-4">
              <div className="bg-primary/10 p-3 rounded-full mr-4">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Technical Skills</h3>
            </div>
            <p className="text-gray-300">
              Go, Python, TypeScript, Ruby for backend systems. Agentic systems: tool calling, RAG, MCP, LangGraph. ML fundamentals from transformers to boosting. PostgreSQL, MongoDB, Neo4j, and vector stores.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={variants}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow theme-transition"
          >
            <div className="flex items-center mb-4">
              <div className="bg-primary/10 p-3 rounded-full mr-4">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <p className="text-gray-300">
              B.S. in Computer Science at BITS Pilani (2024–2028), CGPA 9.3/10. Design before code. AI as an assistant, never the decision-maker.
            </p>
            
          </motion.div>

          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={variants}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow theme-transition"
          >
            <div className="flex items-center mb-4">
              <div className="bg-primary/10 p-3 rounded-full mr-4">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Current Focus</h3>
            </div>
            <p className="text-gray-300">
              World-model-inspired agentic systems for scientific reasoning at Lemnisca — evidence-grounded pipelines with deterministic verification loops, published at CAISc 2026.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

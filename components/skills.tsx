"use client"

import { useInView } from "react-intersection-observer"
import { motion } from "framer-motion"
import { TerminalAnimation } from "@/components/terminal-animation"

const skillCategories = [
  {
    name: "Languages",
    capabilities: [
      "Go — concurrency-safe servers & systems",
      "Python — AI/ML pipelines & services",
      "TypeScript — production LLM backends",
      "Ruby — Rails monolith development",
    ],
  },
  {
    name: "Backend & Systems",
    capabilities: [
      "REST APIs & gRPC",
      "Concurrency & distributed workers",
      "Queues (BullMQ) & caching",
      "Observability & rate limiting",
    ],
  },
  {
    name: "AI/ML Systems",
    capabilities: [
      "Agentic systems & tool calling",
      "RAG, embeddings & vector search",
      "MCP & LangGraph orchestration",
      "Deterministic verification loops",
    ],
  },
  {
    name: "Machine Learning",
    capabilities: [
      "Neural networks & Transformers",
      "LSTMs & sequence models",
      "Regression, SVMs, decision trees",
      "Bagging & boosting ensembles",
    ],
  },
  {
    name: "Databases",
    capabilities: [
      "PostgreSQL & MongoDB",
      "Neo4j graph modeling",
      "Pinecone, Qdrant, FAISS vector stores",
      "N+1 elimination & query optimization",
    ],
  },
  {
    name: "Infrastructure",
    capabilities: [
      "Docker & Git workflows",
      "Google Cloud (GCP)",
      "AWS",
      "HuggingFace Spaces",
    ],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">03 / the toolbox</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-300">
            A rough sketch of my inventory till now :)
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="md:col-span-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {skillCategories.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  transition={{ duration: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300"
                >
                  <h3 className="font-bold text-lg text-primary mb-3">{skill.name}</h3>
                  <ul className="space-y-2">
                    {skill.capabilities.map((capability, idx) => (
                      <li key={idx} className="text-gray-300 text-sm flex items-start">
                        <span className="text-primary mr-2 mt-1">›</span>
                        {capability}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center items-center"
          >
            <div className="relative">
              <TerminalAnimation />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useInView } from "react-intersection-observer"
import { motion } from "framer-motion"
import { FileText, Trophy, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const achievements = [
  {
    title: "Google BigCode Prelims",
    result: "Top 15,000 / 400,000+",
    detail: "Qualified among 400,000+ participants in Google's competitive coding prelims.",
  },
  {
    title: "Meta × HuggingFace RL Hackathon",
    result: "Rank 158 / 15,000+ teams",
    detail: "Placed in the top ~1% of teams in a reinforcement learning hackathon.",
  },
]

export default function Research() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="research" className="py-20 bg-gray-800/50 theme-transition relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">02 / published & ranked</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research & Recognition</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-300">
            Peer-reviewed research and competitive results.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Publication card — styled like a paper citation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group mb-12"
          >
            <motion.div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-red-800/30 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300" />
            <div className="relative bg-gray-900 rounded-lg shadow-lg p-8 border border-gray-800 group-hover:border-primary/30 transition-colors">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <Badge className="bg-primary text-white font-mono text-xs">Accepted at CAISc 2026</Badge>
                </div>
                <span className="font-mono text-xs text-gray-500 tracking-widest uppercase">Publication</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-100 mb-3 group-hover:text-primary transition-colors">
                FermDocs: World-Model-Inspired Reasoning for Industrial Fermentation
              </h3>
              <p className="text-gray-300 mb-6">
                Designed and implemented a scientific troubleshooting and optimization system for industrial
                experimental workflows — combining mechanistic reasoning, evidence grounding, and iterative
                verification to diagnose failures and recommend corrective actions.
              </p>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <Button size="sm" className="bg-primary hover:bg-red-800 transition-colors" asChild>
                  <a
                    href="https://drive.google.com/file/d/1L9pU5seQahEeV_fZs-ToiKXQgHZQRNla/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Read the Paper
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-gray-900 rounded-lg shadow-md p-6 border border-gray-800 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Trophy className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-100">{achievement.title}</h3>
                    <p className="font-mono text-sm text-primary">{achievement.result}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-300">{achievement.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

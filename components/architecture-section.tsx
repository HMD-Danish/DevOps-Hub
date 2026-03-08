"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Code2,
  GitBranch,
  Play,
  Container,
  Boxes,
  Cloud,
  Activity,
  ArrowRight,
} from "lucide-react"

const pipelineSteps = [
  {
    icon: Code2,
    label: "Developer",
    description: "Writes code and pushes to repository",
    color: "#ef4444",
  },
  {
    icon: GitBranch,
    label: "Git",
    description: "Version control and code management",
    color: "#f97316",
  },
  {
    icon: Play,
    label: "Jenkins",
    description: "Triggers CI/CD pipeline builds",
    color: "#22c55e",
  },
  {
    icon: Container,
    label: "Docker",
    description: "Containerizes application",
    color: "#06b6d4",
  },
  {
    icon: Boxes,
    label: "Kubernetes",
    description: "Orchestrates container deployment",
    color: "#3b82f6",
  },
  {
    icon: Cloud,
    label: "Cloud",
    description: "Hosts infrastructure at scale",
    color: "#8b5cf6",
  },
  {
    icon: Activity,
    label: "Monitoring",
    description: "Observes performance and health",
    color: "#ec4899",
  },
]

export function ArchitectureSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-primary">
            Architecture
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Pipeline</span> Flow
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            See how code flows from development to production through an
            automated DevOps pipeline.
          </p>
        </motion.div>

        {/* Pipeline Flow */}
        <div className="glass glow-border overflow-x-auto rounded-2xl p-6 md:p-8">
          <div className="flex min-w-[800px] items-center justify-between gap-2">
            {pipelineSteps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="group flex flex-col items-center gap-3">
                    <motion.div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl transition-all group-hover:scale-110"
                      style={{
                        backgroundColor: `${step.color}15`,
                        border: `1px solid ${step.color}40`,
                      }}
                      whileHover={{
                        boxShadow: `0 0 20px ${step.color}40`,
                      }}
                    >
                      <Icon
                        className="h-7 w-7"
                        style={{ color: step.color }}
                      />
                    </motion.div>
                    <div className="text-center">
                      <p
                        className="text-sm font-bold"
                        style={{ color: step.color }}
                      >
                        {step.label}
                      </p>
                      <p className="max-w-[100px] text-[10px] leading-tight text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {i < pipelineSteps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: i * 0.1 + 0.3 }}
                    >
                      <ArrowRight className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "10x", label: "Faster Deployments" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "50%", label: "Cost Reduction" },
            { value: "24/7", label: "Monitoring" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass glow-border rounded-2xl p-4 text-center"
            >
              <p className="text-2xl font-bold text-primary md:text-3xl">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

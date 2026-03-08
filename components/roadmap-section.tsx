"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Terminal,
  Network,
  GitBranch,
  Play,
  Container,
  Boxes,
  Cloud,
  Activity,
  ChevronRight,
} from "lucide-react"

const roadmapLevels = [
  {
    level: "Beginner",
    color: "#22c55e",
    items: [
      {
        icon: Terminal,
        title: "Linux Fundamentals",
        desc: "Learn command line, file system, permissions, shell scripting, and process management.",
      },
      {
        icon: Network,
        title: "Networking Basics",
        desc: "Understand TCP/IP, DNS, HTTP, load balancing, firewalls, and network troubleshooting.",
      },
      {
        icon: GitBranch,
        title: "Git & Version Control",
        desc: "Master branching, merging, rebasing, pull requests, and collaboration workflows.",
      },
    ],
  },
  {
    level: "Intermediate",
    color: "#f97316",
    items: [
      {
        icon: Play,
        title: "CI/CD Pipelines",
        desc: "Build automated pipelines with Jenkins, GitHub Actions, or GitLab CI for continuous delivery.",
      },
      {
        icon: Container,
        title: "Docker & Containers",
        desc: "Create Dockerfiles, manage images, use Docker Compose, and understand container networking.",
      },
      {
        icon: Boxes,
        title: "Kubernetes",
        desc: "Deploy and manage pods, services, deployments, and Helm charts in Kubernetes clusters.",
      },
    ],
  },
  {
    level: "Advanced",
    color: "#ef4444",
    items: [
      {
        icon: Cloud,
        title: "Cloud Platforms",
        desc: "Master AWS, Azure, or GCP services including compute, storage, networking, and serverless.",
      },
      {
        icon: Activity,
        title: "Monitoring & Observability",
        desc: "Implement Prometheus, Grafana, ELK stack, distributed tracing, and alerting systems.",
      },
    ],
  },
]

export function RoadmapSection() {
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
            Learning Path
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Roadmap</span>
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Follow this structured learning path from beginner to advanced
            DevOps engineering.
          </p>
        </motion.div>

        <div className="relative space-y-12">
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 left-6 hidden w-px bg-border md:left-1/2 md:block" />

          {roadmapLevels.map((level, levelIndex) => (
            <motion.div
              key={level.level}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: levelIndex * 0.2 }}
            >
              {/* Level Header */}
              <div className="mb-6 flex items-center justify-center">
                <div
                  className="glass glow-border rounded-2xl px-6 py-2 text-sm font-bold"
                  style={{ color: level.color }}
                >
                  <div className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4" />
                    {level.level}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {level.items.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        duration: 0.5,
                        delay: levelIndex * 0.2 + i * 0.1,
                      }}
                      className="glass glow-border glass-hover group rounded-2xl p-5 transition-all hover:scale-[1.02]"
                    >
                      <div
                        className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${level.color}15` }}
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{ color: level.color }}
                        />
                      </div>
                      <h4 className="mb-1 font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
